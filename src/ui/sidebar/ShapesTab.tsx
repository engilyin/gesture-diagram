import { useState } from 'react'
import { useShapeSearch } from './useShapeSearch'
import { ShapeItem } from './ShapeItem'
import './ShapesTab.css'

export function ShapesTab() {
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['Basic Shapes', 'Flowchart']))
  const groups = useShapeSearch(query)

  const toggleCategory = (cat: string) => {
    setExpanded(prev => {
      const next = new Set(prev)
      if (next.has(cat)) {
        next.delete(cat)
      } else {
        next.add(cat)
      }
      return next
    })
  }

  return (
    <div className="shapes-tab" data-testid="shapes-tab">
      <div className="shapes-tab__search">
        <input
          type="search"
          placeholder="Search shapes…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="shapes-tab__search-input"
          aria-label="Search shapes"
        />
      </div>

      {groups.length === 0 && (
        <p className="shapes-tab__empty">No shapes match &quot;{query}&quot;</p>
      )}

      {groups.map(group => (
        <section key={group.category} className="shapes-tab__group">
          <button
            type="button"
            className="shapes-tab__category-header"
            onClick={() => toggleCategory(group.category)}
            aria-expanded={expanded.has(group.category)}
          >
            <span>{group.category}</span>
            <span className="shapes-tab__count">{group.shapes.length}</span>
            <span className="shapes-tab__chevron" aria-hidden="true">
              {expanded.has(group.category) ? '▾' : '▸'}
            </span>
          </button>

          {expanded.has(group.category) && (
            <div className="shapes-tab__grid" role="list">
              {group.shapes.map(def => (
                <ShapeItem key={def.id} def={def} />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  )
}
