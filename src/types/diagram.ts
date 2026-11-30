export interface StyleRef {
  fill?: string
  stroke?: string
  strokeWidth?: number
  opacity?: number
  fontSize?: number
  fontFamily?: string
  textColor?: string
  cornerRadius?: number
  dash?: number[]
  shadow?: boolean
  token?: string
}

export interface NewNode {
  id: string
  kind: string   // references ShapeDefinition.id e.g. "basic/rect"
  x: number; y: number
  width: number; height: number
  rotation: number
  label: string
  style: StyleRef
  parentId: string | null
  layerId: string
  locked: boolean
  params: Record<string, unknown>
}

export interface NewEdge {
  id: string
  fromId: string; fromPort?: string
  toId: string;   toPort?: string
  routing: 'straight' | 'orthogonal' | 'curved'
  waypoints: Array<{ x: number; y: number }>
  style: StyleRef
  labels: Array<{ position: 'start' | 'mid' | 'end'; text: string }>
  semanticType?: string
}

export interface NewLayer {
  id: string
  name: string
  visible: boolean
  locked: boolean
  opacity: number
  order: number
}

export interface NewDiagram {
  schemaVersion: number
  id: string
  profile: string
  meta: { title: string; width?: number; height?: number; background?: string }
  layers: NewLayer[]
  nodes: NewNode[]
  edges: NewEdge[]
  assets: Array<{ id: string; hash: string; mime: string; src: string }>
  styleTokens: Record<string, StyleRef>
}

export type Op =
  | { type: 'create-node'; node: NewNode }
  | { type: 'delete-node'; id: string }
  | { type: 'set-property'; id: string; key: keyof NewNode; value: unknown }
  | { type: 'create-edge'; edge: NewEdge }
  | { type: 'delete-edge'; id: string }
  | { type: 'reparent'; id: string; newParentId: string | null }
