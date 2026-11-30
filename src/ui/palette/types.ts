export interface PieSegmentDef {
  id: string
  icon: string
  label: string
  description: string
  shortcut?: string
  secondary?: boolean
  submenu?: PieSegmentDef[]
  disabled?: boolean
}

export interface RadialMenuConfig {
  segments: PieSegmentDef[]
  radius?: number
}
