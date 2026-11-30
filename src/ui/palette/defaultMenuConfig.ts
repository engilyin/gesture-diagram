import type { RadialMenuConfig } from './types'

export const DEFAULT_SHAPE_MENU: RadialMenuConfig = {
  radius: 76,
  segments: [
    { id: 'convert',   icon: '⬡', label: 'Convert',   description: 'Change the shape type' },
    { id: 'connect',   icon: '→', label: 'Connect',   description: 'Draw a connector from this shape' },
    { id: 'style',     icon: '🎨', label: 'Style',    description: 'Change fill color and stroke' },
    { id: 'duplicate', icon: '⧉',  label: 'Duplicate', description: 'Duplicate this shape' },
    { id: 'text',      icon: 'T',  label: 'Label',     description: 'Edit shape text' },
    { id: 'delete',    icon: '✕',  label: 'Delete',    description: 'Delete this shape', secondary: true },
    { id: 'more',      icon: '…',  label: 'More',      description: 'More actions', secondary: true },
  ],
}
