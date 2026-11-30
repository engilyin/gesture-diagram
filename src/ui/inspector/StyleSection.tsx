import type { StyleRef } from '../../types/diagram'

const STYLE_PRESETS: Array<{ id: string; label: string; preview: StyleRef }> = [
  { id: 'minimal',  label: 'Minimal',  preview: { fill: '#ffffff', stroke: '#8899cc', strokeWidth: 1.5, opacity: 1 } },
  { id: 'filled',   label: 'Filled',   preview: { fill: '#5b8cff', stroke: 'transparent', strokeWidth: 0, opacity: 1 } },
  { id: 'outline',  label: 'Outline',  preview: { fill: 'transparent', stroke: '#5b8cff', strokeWidth: 2, opacity: 1 } },
  { id: 'shadow',   label: 'Shadow',   preview: { fill: '#ffffff', stroke: '#dde6ff', strokeWidth: 1.5, shadow: true, opacity: 1 } },
  { id: 'dashed',   label: 'Dashed',   preview: { fill: '#ffffff', stroke: '#8899cc', strokeWidth: 1.5, dash: [6, 4], opacity: 1 } },
  { id: 'vibrant',  label: 'Vibrant',  preview: { fill: '#6366f1', stroke: 'transparent', strokeWidth: 0, opacity: 0.9 } },
]

const FILL_SWATCHES = [
  '#ffffff', '#f1f5f9', '#dde6ff', '#a5b4fc', '#5b8cff',
  '#818cf8', '#6366f1', '#fef9c3', '#fde68a', '#86efac',
  '#34d399', '#f87171',
]

const STROKE_SWATCHES = ['#1a2444', '#5166ad', '#5b8cff', '#ef4444', '#22c55e', 'transparent']

interface StyleSectionProps {
  style: StyleRef
  kind: string
  onChange: (patch: Partial<StyleRef>) => void
}

export function StyleSection({ style, onChange }: StyleSectionProps) {
  return (
    <section className="style-section" aria-label="Style" data-testid="style-section">
      <h3 className="style-section__heading">Style</h3>

      {/* Presets */}
      <div className="style-section__presets" aria-label="Style presets" data-testid="style-presets">
        {STYLE_PRESETS.map(preset => (
          <button
            key={preset.id}
            type="button"
            className="style-preset-btn"
            onClick={() => onChange(preset.preview)}
            title={preset.label}
            aria-label={preset.label}
            data-preset-id={preset.id}
          >
            <svg width="32" height="24" viewBox="0 0 32 24" aria-hidden="true">
              <rect
                x="4" y="4" width="24" height="16"
                fill={preset.preview.fill}
                stroke={preset.preview.stroke === 'transparent' ? 'none' : preset.preview.stroke}
                strokeWidth={preset.preview.strokeWidth}
                strokeDasharray={preset.preview.dash?.join(' ')}
                rx="3"
              />
            </svg>
            <span>{preset.label}</span>
          </button>
        ))}
      </div>

      {/* Fill swatches */}
      <div className="style-section__group">
        <label className="style-section__label">Fill</label>
        <div className="swatch-row" data-testid="fill-swatches">
          {FILL_SWATCHES.map(color => (
            <button
              key={color}
              type="button"
              className={`swatch ${style.fill === color ? 'swatch--active' : ''}`}
              style={{ background: color, border: color === '#ffffff' ? '1px solid #dde6ff' : undefined }}
              onClick={() => onChange({ fill: color })}
              aria-label={`Fill ${color}`}
              title={color}
              data-swatch-color={color}
            />
          ))}
        </div>
      </div>

      {/* Stroke */}
      <div className="style-section__group">
        <label className="style-section__label">Stroke</label>
        <div className="style-section__row">
          <div className="swatch-row">
            {STROKE_SWATCHES.map(color => (
              <button
                key={color}
                type="button"
                className={`swatch ${style.stroke === color ? 'swatch--active' : ''}`}
                style={{ background: color === 'transparent'
                  ? 'linear-gradient(135deg, #fff 45%, #ef4444 55%)'
                  : color }}
                onClick={() => onChange({ stroke: color })}
                aria-label={`Stroke ${color}`}
              />
            ))}
          </div>
          <select
            className="style-section__select"
            value={style.strokeWidth ?? 2}
            onChange={e => onChange({ strokeWidth: Number(e.target.value) })}
            aria-label="Stroke width"
          >
            <option value={1}>Thin</option>
            <option value={2}>Medium</option>
            <option value={4}>Thick</option>
          </select>
        </div>
      </div>

      {/* Opacity */}
      <div className="style-section__group">
        <label className="style-section__label" htmlFor="opacity-slider">Opacity</label>
        <div className="style-section__row">
          <input
            id="opacity-slider"
            type="range" min={0.1} max={1} step={0.05}
            value={style.opacity ?? 1}
            onChange={e => onChange({ opacity: Number(e.target.value) })}
            className="style-section__slider"
            aria-label={`Opacity ${Math.round((style.opacity ?? 1) * 100)}%`}
          />
          <span className="style-section__value">{Math.round((style.opacity ?? 1) * 100)}%</span>
        </div>
      </div>
    </section>
  )
}
