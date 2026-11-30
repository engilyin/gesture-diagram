import { normalizeStroke, optimalCosineDistance } from './recognizer'
import type { Point, Candidate, RecognizeContext } from './types'
import type { NormalizedPoint } from '../../types/shapes'
import { shapeRegistry } from '../registry/ShapeRegistry'
import { registryEvents } from '../registry/registryEvents'

interface Template {
  kind: string
  vector: number[]
}

/** High-level gesture recognizer using $1 Protractor algorithm. */
export class GestureRecognizer {
  private templates: Template[] = []

  constructor() {
    // Reload templates whenever a pack is registered or unregistered
    registryEvents.onPackRegistered(() => this.loadTemplatesFromRegistry())
    registryEvents.onPackUnregistered(() => this.loadTemplatesFromRegistry())
  }

  /** Rebuild templates from the current ShapeRegistry state. */
  loadTemplatesFromRegistry(): void {
    this.templates = []
    for (const def of shapeRegistry.getAll()) {
      this.addTemplatesForShape(def.id, def.gestureTemplates)
    }
  }

  private addTemplatesForShape(kind: string, gestureTemplates: NormalizedPoint[][]): void {
    for (const tmpl of gestureTemplates) {
      const pts = tmpl.map(([x, y]) => ({ x, y }))
      this.templates.push({ kind, vector: normalizeStroke(pts) })
    }
  }

  /**
   * Manually add a template (for user-trainable gestures).
   * @param kind — ShapeDefinition.id
   * @param points — raw canvas-coordinate stroke points
   */
  addTemplate(kind: string, points: Point[]): void {
    this.templates.push({ kind, vector: normalizeStroke(points) })
  }

  /**
   * Recognize a stroke and return ranked candidates.
   * Returns [] if the stroke is too short, too small, or started on a port.
   */
  recognize(rawPoints: Point[], context?: RecognizeContext): Candidate[] {
    if (context?.startedOnPort) return []
    if (rawPoints.length < 4) return []

    const bbox = this.calcBoundingBox(rawPoints)
    if (bbox.w < 10 && bbox.h < 10) return []

    if (this.templates.length === 0) return []

    const strokeVec = normalizeStroke(rawPoints)

    const scored = this.templates.map(t => ({
      kind: t.kind,
      distance: optimalCosineDistance(strokeVec, t.vector),
    }))

    scored.sort((a, b) => a.distance - b.distance)

    // De-duplicate: keep best score per kind
    const seen = new Set<string>()
    const deduped = scored.filter(s => {
      if (seen.has(s.kind)) return false
      seen.add(s.kind)
      return true
    })

    // Convert distance to [0,1] confidence (0 distance = 1.0 confidence)
    const maxDist = 1.5
    return deduped.slice(0, 5).map(s => ({
      kind: s.kind,
      confidence: Math.max(0, 1 - s.distance / maxDist),
      boundingBox: bbox,
    }))
  }

  /** Returns the top candidate's kind if confidence exceeds threshold, else null. */
  topKind(rawPoints: Point[], threshold = 0.4, context?: RecognizeContext): string | null {
    const candidates = this.recognize(rawPoints, context)
    if (candidates.length > 0 && candidates[0].confidence >= threshold) {
      return candidates[0].kind
    }
    return null
  }

  private calcBoundingBox(points: Point[]): { x: number; y: number; w: number; h: number } {
    const xs = points.map(p => p.x)
    const ys = points.map(p => p.y)
    const minX = Math.min(...xs), maxX = Math.max(...xs)
    const minY = Math.min(...ys), maxY = Math.max(...ys)
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY }
  }
}

export const gestureRecognizer = new GestureRecognizer()
