/** Normalized 2D point [x, y] in [0,1] coordinate space */
export type NormalizedPoint = [number, number]

export interface Rect { x: number; y: number; w: number; h: number }

export interface Port {
  id: string
  x: number  // relative [0,1] on bounding box
  y: number
  label?: string
}

export interface RenderPath {
  /** SVG path data string relative to (0,0)→(w,h) bounding box */
  svgPath: string
  fill: boolean
}

export interface ShapeDefinition {
  id: string            // e.g. "basic/rect", "flowchart/decision"
  displayName: string
  category: string
  renderPath(w: number, h: number, params?: Record<string, unknown>): RenderPath
  defaultPorts: Port[]
  defaultStyle: {
    fill?: string
    stroke?: string
    strokeWidth?: number
    opacity?: number
  }
  paramSchema?: object
  gestureTemplates: NormalizedPoint[][]
  textArea: Rect | null
}

export interface ShapePackManifest {
  name: string
  version: string
  license: string
  author?: string
  shapes: ShapeDefinition[]
}
