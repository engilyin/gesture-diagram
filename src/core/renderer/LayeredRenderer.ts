import { shapeRegistry } from '../registry/ShapeRegistry'
import type { DiagramElement } from '../../editor/types'

export interface ViewState {
  x: number
  y: number
  scale: number
}

export interface RenderState {
  elements: DiagramElement[]
  view: ViewState
  selectedIds: Set<string>
  activeStroke: Array<{ x: number; y: number }> | null
  ghostKind: string | null
  background: string
  darkMode: boolean
}

export type DirtyFlag = 'grid' | 'shapes' | 'stroke' | 'all'

/**
 * 4-layer Canvas 2D renderer driven by a single requestAnimationFrame loop.
 *
 * Layer 0 (gridCanvas)   — static dot grid; redraws on zoom or theme change only
 * Layer 1 (shapeCanvas)  — shape geometry via ShapeDefinition.renderPath
 * Layer 2 (SVG/DOM)      — gizmo/selection overlay; managed by React outside this class
 * Layer 3 (strokeCanvas) — live ink + ghost preview at pointer rate
 */
export class LayeredRenderer {
  private gridCanvas!: HTMLCanvasElement
  private shapeCanvas!: HTMLCanvasElement
  private strokeCanvas!: HTMLCanvasElement
  private state: RenderState | null = null
  private dirty = new Set<DirtyFlag>()
  private rafHandle = 0
  private resizeObserver: ResizeObserver | null = null

  attach(
    grid: HTMLCanvasElement,
    shapes: HTMLCanvasElement,
    stroke: HTMLCanvasElement,
  ): void {
    this.gridCanvas = grid
    this.shapeCanvas = shapes
    this.strokeCanvas = stroke

    this.resizeObserver = new ResizeObserver(() => this.syncSizes())
    this.resizeObserver.observe(grid.parentElement ?? grid)
    this.syncSizes()
    this.startLoop()
  }

  detach(): void {
    cancelAnimationFrame(this.rafHandle)
    this.resizeObserver?.disconnect()
    this.resizeObserver = null
  }

  update(state: RenderState, dirty: DirtyFlag[]): void {
    this.state = state
    dirty.forEach(d => this.dirty.add(d))
  }

  private syncSizes(): void {
    const container = this.gridCanvas.parentElement
    if (!container) return
    const { width, height } = container.getBoundingClientRect()
    for (const canvas of [this.gridCanvas, this.shapeCanvas, this.strokeCanvas]) {
      canvas.width = Math.round(width)
      canvas.height = Math.round(height)
    }
    this.dirty.add('all')
  }

  private startLoop(): void {
    const loop = () => {
      this.flush()
      this.rafHandle = requestAnimationFrame(loop)
    }
    this.rafHandle = requestAnimationFrame(loop)
  }

  private flush(): void {
    if (!this.state || this.dirty.size === 0) return
    const flags = new Set(this.dirty)
    this.dirty.clear()

    if (flags.has('all') || flags.has('grid')) this.renderGrid()
    if (flags.has('all') || flags.has('shapes')) this.renderShapes()
    if (flags.has('all') || flags.has('stroke')) this.renderStroke()
  }

  private renderGrid(): void {
    const ctx = this.gridCanvas.getContext('2d')
    if (!ctx || !this.state) return
    const { width, height } = this.gridCanvas
    ctx.clearRect(0, 0, width, height)

    const { view, darkMode } = this.state
    const gridSize = 28 * view.scale
    const dotRadius = 1
    const dotColor = darkMode ? 'rgba(148,163,184,0.18)' : 'rgba(99,115,165,0.18)'

    const startX = ((-view.x % gridSize) + gridSize) % gridSize
    const startY = ((-view.y % gridSize) + gridSize) % gridSize

    ctx.fillStyle = dotColor
    for (let x = startX; x < width; x += gridSize) {
      for (let y = startY; y < height; y += gridSize) {
        ctx.beginPath()
        ctx.arc(x, y, dotRadius, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  private renderShapes(): void {
    const ctx = this.shapeCanvas.getContext('2d')
    if (!ctx || !this.state) return
    const { width, height } = this.shapeCanvas
    ctx.clearRect(0, 0, width, height)

    const { elements, view, selectedIds } = this.state
    ctx.save()
    ctx.translate(-view.x, -view.y)
    ctx.scale(view.scale, view.scale)

    for (const el of elements) {
      if (el.kind === 'line' || el.kind === 'ink') {
        this.renderConnectorOrInk(ctx, el, selectedIds)
        continue
      }

      const def = shapeRegistry.get(el.kind)
      ctx.save()
      ctx.translate(el.x, el.y)
      if (el.rotation) ctx.rotate(el.rotation * Math.PI / 180)

      const isSelected = selectedIds.has(el.id)

      if (!def) {
        // Fallback: dashed border for unknown shape kinds
        ctx.setLineDash([6, 4])
        ctx.strokeStyle = '#ef4444'
        ctx.lineWidth = 1.5
        ctx.strokeRect(0, 0, el.width, el.height)
        ctx.setLineDash([])
        ctx.fillStyle = '#ef4444'
        ctx.font = '11px sans-serif'
        ctx.fillText('⚠ ' + el.kind, 4, 16)
        ctx.restore()
        continue
      }

      try {
        const { svgPath, fill } = def.renderPath(el.width, el.height, {})
        const path = new Path2D(svgPath)

        ctx.fillStyle = el.color ?? def.defaultStyle.fill ?? '#eef2ff'
        ctx.strokeStyle = isSelected ? '#5b8cff' : (def.defaultStyle.stroke ?? '#2f3849')
        ctx.lineWidth = isSelected ? 3 : (el.strokeWidth ?? def.defaultStyle.strokeWidth ?? 2)

        if (el.styleVariant === 'dashed') ctx.setLineDash([6, 4])
        if (el.styleVariant === 'outlined') ctx.fillStyle = 'transparent'

        if (fill && el.styleVariant !== 'outlined') ctx.fill(path)
        if (el.styleVariant !== 'filled') ctx.stroke(path)
        ctx.setLineDash([])
      } catch {
        // shape render error — skip gracefully
      }

      // Label
      if (el.text) {
        const fontSize = 14
        ctx.fillStyle = '#1f2937'
        ctx.font = `${fontSize}px Inter, sans-serif`
        ctx.textAlign = el.textAlignHorizontal === 'left' ? 'left'
          : el.textAlignHorizontal === 'right' ? 'right' : 'center'
        ctx.textBaseline = 'middle'
        const tx = el.textAlignHorizontal === 'left' ? 8
          : el.textAlignHorizontal === 'right' ? el.width - 8 : el.width / 2
        ctx.fillText(el.text, tx, el.height / 2, el.width - 16)
      }

      ctx.restore()
    }
    ctx.restore()
  }

  private renderConnectorOrInk(
    ctx: CanvasRenderingContext2D,
    el: DiagramElement,
    selectedIds: Set<string>,
  ): void {
    const pts = el.points
    if (!pts || pts.length < 2) return

    ctx.save()
    ctx.strokeStyle = selectedIds.has(el.id) ? '#5b8cff' : (el.color ?? '#374151')
    ctx.lineWidth = el.strokeWidth ?? 2
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(pts[0].x, pts[0].y)
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y)
    ctx.stroke()
    ctx.restore()
  }

  private renderStroke(): void {
    const ctx = this.strokeCanvas.getContext('2d')
    if (!ctx || !this.state) return
    const { width, height } = this.strokeCanvas
    ctx.clearRect(0, 0, width, height)

    const { activeStroke, ghostKind, view } = this.state
    if (!activeStroke || activeStroke.length < 2) return

    ctx.save()
    ctx.translate(-view.x, -view.y)
    ctx.scale(view.scale, view.scale)

    // Raw ink
    ctx.beginPath()
    ctx.strokeStyle = 'rgba(99,102,241,0.55)'
    ctx.lineWidth = 2
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    activeStroke.forEach((pt, i) =>
      i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y),
    )
    ctx.stroke()

    // Ghost preview
    if (ghostKind) {
      const def = shapeRegistry.get(ghostKind)
      if (def) {
        const xs = activeStroke.map(p => p.x)
        const ys = activeStroke.map(p => p.y)
        const minX = Math.min(...xs), maxX = Math.max(...xs)
        const minY = Math.min(...ys), maxY = Math.max(...ys)
        const w = Math.max(maxX - minX, 20), h = Math.max(maxY - minY, 20)
        try {
          const { svgPath, fill } = def.renderPath(w, h)
          const path = new Path2D(svgPath)
          ctx.save()
          ctx.translate(minX, minY)
          ctx.globalAlpha = 0.3
          ctx.strokeStyle = '#5b8cff'
          ctx.lineWidth = 2.5
          if (fill) { ctx.fillStyle = 'rgba(91,140,255,0.08)'; ctx.fill(path) }
          ctx.stroke(path)
          ctx.restore()
        } catch { /* ignore */ }
      }
    }

    ctx.restore()
  }
}
