import type { ShapeDefinition } from '../../types/shapes'

interface ShapeItemProps {
  def: ShapeDefinition
}

export function ShapeItem({ def }: ShapeItemProps) {
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'copy'
    e.dataTransfer.setData('application/gesture-diagram-shape', def.id)
  }

  const handleClick = () => {
    document.dispatchEvent(new CustomEvent('gesture-diagram:place-shape', {
      detail: { kind: def.id },
    }))
  }

  let previewPath = def.renderPath(40, 32)
  return (
    <div
      role="listitem"
      className="shape-item"
      draggable
      onDragStart={handleDragStart}
      onClick={handleClick}
      tabIndex={0}
      onKeyDown={e => { if (e.key === 'Enter') handleClick() }}
      title={def.displayName}
      aria-label={def.displayName}
      data-shape-id={def.id}
    >
      <svg className="shape-item__preview" viewBox="0 0 44 36" width="44" height="36" aria-hidden="true">
        <g transform="translate(2, 2)">
          <path
            d={previewPath.svgPath}
            fill={previewPath.fill ? (def.defaultStyle.fill ?? '#eef2ff') : 'none'}
            stroke={def.defaultStyle.stroke ?? '#2f3849'}
            strokeWidth="1.5"
          />
        </g>
      </svg>
      <span className="shape-item__label">{def.displayName}</span>
    </div>
  )
}
