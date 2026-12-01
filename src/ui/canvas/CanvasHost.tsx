import { useEffect, useRef, useCallback } from 'react'
import { LayeredRenderer } from '../../core/renderer/LayeredRenderer'
import type { RenderState, DirtyFlag } from '../../core/renderer/LayeredRenderer'

export type { RenderState, DirtyFlag }

interface CanvasHostProps {
  renderState: RenderState
  dirty?: DirtyFlag[]
  onStrokeStart?: (x: number, y: number) => void
  onStrokeMove?: (x: number, y: number) => void
  onStrokeEnd?: () => void
  onCanvasClick?: (x: number, y: number) => void
  style?: React.CSSProperties
  className?: string
}

/**
 * Hosts the 4-layer canvas stack.
 * Layer 0: grid (canvas, z-index 0)
 * Layer 1: shapes (canvas, z-index 1)
 * Layer 2: gizmo SVG overlay — rendered by parent via children/portal
 * Layer 3: stroke/ink (canvas, z-index 3, receives pointer events)
 */
export function CanvasHost({
  renderState,
  dirty = ['all'],
  onStrokeStart,
  onStrokeMove,
  onStrokeEnd,
  onCanvasClick,
  style,
  className,
}: CanvasHostProps) {
  const gridRef = useRef<HTMLCanvasElement>(null)
  const shapeRef = useRef<HTMLCanvasElement>(null)
  const strokeRef = useRef<HTMLCanvasElement>(null)
  const rendererRef = useRef<LayeredRenderer | null>(null)

  // Initialize renderer once
  useEffect(() => {
    if (!gridRef.current || !shapeRef.current || !strokeRef.current) return
    const renderer = new LayeredRenderer()
    renderer.attach(gridRef.current, shapeRef.current, strokeRef.current)
    rendererRef.current = renderer
    return () => {
      renderer.detach()
      rendererRef.current = null
    }
  }, [])

  // Push state changes to renderer
  useEffect(() => {
    rendererRef.current?.update(renderState, dirty)
  })

  // Pointer event handling
  const toCanvasCoords = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }, [])

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const { x, y } = toCanvasCoords(e)
    onStrokeStart?.(x, y)
  }, [toCanvasCoords, onStrokeStart])

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.buttons === 0) return
    const { x, y } = toCanvasCoords(e)
    onStrokeMove?.(x, y)
  }, [toCanvasCoords, onStrokeMove])

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    onStrokeEnd?.()
    if (e.type === 'pointerup') {
      const { x, y } = toCanvasCoords(e)
      onCanvasClick?.(x, y)
    }
  }, [toCanvasCoords, onStrokeEnd, onCanvasClick])

  const layerStyle: React.CSSProperties = {
    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
  }

  return (
    <div
      style={{ position: 'relative', width: '100%', height: '100%', ...style }}
      className={className}
    >
      <canvas ref={gridRef}  style={{ ...layerStyle, zIndex: 0 }} aria-hidden="true" />
      <canvas ref={shapeRef} style={{ ...layerStyle, zIndex: 1 }} aria-hidden="true" />
      <canvas
        ref={strokeRef}
        style={{ ...layerStyle, zIndex: 3, cursor: 'crosshair' }}
        aria-label="Diagram canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      />
    </div>
  )
}
