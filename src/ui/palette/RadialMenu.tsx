import { useEffect, useRef } from 'react'
import type { RadialMenuConfig, PieSegmentDef } from './types'
import './RadialMenu.css'

interface RadialMenuProps {
  config: RadialMenuConfig
  position: { x: number; y: number }
  isOpen: boolean
  onAction: (segmentId: string) => void
  onClose: () => void
}

export function RadialMenu({ config, position, isOpen, onAction, onClose }: RadialMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)
  const radius = config.radius ?? 76

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) onClose()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onOutside)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const count = config.segments.length
  const angleStep = 360 / count

  const handleSegment = (seg: PieSegmentDef) => {
    if (seg.disabled) return
    onAction(seg.id)
    if (!seg.submenu) onClose()
  }

  return (
    <div
      ref={menuRef}
      className="radial-menu radial-menu--open"
      style={{ left: position.x, top: position.y }}
      role="menu"
      aria-label="Shape quick actions"
      data-testid="radial-menu"
    >
      <div className="radial-menu__center" aria-hidden="true" />

      {config.segments.map((seg, i) => {
        const angleDeg = angleStep * i - 90
        const angleRad = angleDeg * (Math.PI / 180)
        const x = Math.cos(angleRad) * radius
        const y = Math.sin(angleRad) * radius

        return (
          <button
            key={seg.id}
            type="button"
            role="menuitem"
            className={[
              'pie-segment',
              seg.secondary ? 'pie-segment--secondary' : '',
              seg.disabled ? 'pie-segment--disabled' : '',
            ].join(' ').trim()}
            style={{
              transform: `translate(${x}px, ${y}px)`,
              animationDelay: `${i * 18}ms`,
            }}
            onClick={() => handleSegment(seg)}
            disabled={seg.disabled}
            title={`${seg.label}${seg.shortcut ? ` (${seg.shortcut})` : ''}`}
            aria-label={seg.description}
            data-segment-id={seg.id}
          >
            <span className="pie-segment__icon" aria-hidden="true">{seg.icon}</span>
            <span className="pie-segment__label">{seg.label}</span>
          </button>
        )
      })}
    </div>
  )
}
