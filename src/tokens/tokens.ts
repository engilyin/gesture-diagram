/** Design token values for Canvas 2D rendering (non-CSS contexts). */
export const tokens = {
  colors: {
    accent: '#5b8cff',
    accentBg: '#eef2ff',
    text: '#1a2444',
    textSecondary: '#5166ad',
    border: '#dde6ff',
    canvasBg: '#eef3ff',
    canvasGrid: 'rgba(99, 115, 165, 0.18)',
    danger: '#ef4444',
    success: '#22c55e',
  },
  dark: {
    accent: '#818cf8',
    accentBg: '#1a1f2e',
    text: '#e2e8f0',
    textSecondary: '#94a3b8',
    border: '#2e3448',
    canvasBg: '#0f1117',
    canvasGrid: 'rgba(148, 163, 184, 0.12)',
  },
  fontSizes: { xs: 11, sm: 13, base: 16, lg: 20, xl: 24 },
  fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif",
  space: { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32 },
  radius: { sm: 6, md: 12, lg: 18, xl: 24 },
  gizmoSize: 10,
} as const

export type Tokens = typeof tokens
