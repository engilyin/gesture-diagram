interface GizmoLayerProps {
  selection: { x: number; y: number; w: number; h: number } | null
}

const RESIZE_CURSORS: Record<string, string> = {
  'resize-nw': 'nw-resize', 'resize-n': 'n-resize', 'resize-ne': 'ne-resize',
  'resize-e': 'e-resize', 'resize-se': 'se-resize', 'resize-s': 's-resize',
  'resize-sw': 'sw-resize', 'resize-w': 'w-resize',
}

export function GizmoLayer({ selection }: GizmoLayerProps) {
  if (!selection) return null
  const { x, y, w, h } = selection

  const resizeHandles = [
    { cx: x,       cy: y,       role: 'resize-nw' },
    { cx: x + w/2, cy: y,       role: 'resize-n' },
    { cx: x + w,   cy: y,       role: 'resize-ne' },
    { cx: x + w,   cy: y + h/2, role: 'resize-e' },
    { cx: x + w,   cy: y + h,   role: 'resize-se' },
    { cx: x + w/2, cy: y + h,   role: 'resize-s' },
    { cx: x,       cy: y + h,   role: 'resize-sw' },
    { cx: x,       cy: y + h/2, role: 'resize-w' },
  ]

  const portHandles = [
    { cx: x + w/2, cy: y,       role: 'port-top' },
    { cx: x + w,   cy: y + h/2, role: 'port-right' },
    { cx: x + w/2, cy: y + h,   role: 'port-bottom' },
    { cx: x,       cy: y + h/2, role: 'port-left' },
  ]

  return (
    <svg
      className="gizmo-layer"
      aria-hidden="true"
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
               pointerEvents: 'none', zIndex: 'var(--z-gizmo)' as never, overflow: 'visible' }}
    >
      {/* Selection outline */}
      <rect
        x={x} y={y} width={w} height={h}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2"
        strokeDasharray="6 3"
      />

      {/* Rotate handle */}
      <line
        x1={x + w/2} y1={y}
        x2={x + w/2} y2={y - 24}
        stroke="var(--color-accent)"
        strokeWidth="1.5"
      />
      <circle
        cx={x + w/2} cy={y - 28} r={5}
        className="gizmo-handle rotate-handle"
        data-role="rotate"
        style={{ pointerEvents: 'all', cursor: 'grab' }}
      />

      {/* Resize handles */}
      {resizeHandles.map(h => (
        <circle
          key={h.role}
          cx={h.cx} cy={h.cy} r={5}
          className="gizmo-handle resize-handle"
          data-role={h.role}
          style={{ pointerEvents: 'all', cursor: RESIZE_CURSORS[h.role] }}
        />
      ))}

      {/* Port handles */}
      {portHandles.map(h => (
        <circle
          key={h.role}
          cx={h.cx} cy={h.cy} r={5}
          className="gizmo-handle port-handle"
          data-role={h.role}
          style={{ pointerEvents: 'all', cursor: 'crosshair' }}
        />
      ))}
    </svg>
  )
}
