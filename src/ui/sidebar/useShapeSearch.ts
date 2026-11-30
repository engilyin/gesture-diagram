import { useState, useEffect } from 'react'
import { shapeRegistry } from '../../core/registry/ShapeRegistry'
import { registryEvents } from '../../core/registry/registryEvents'
import type { ShapeDefinition } from '../../types/shapes'

export interface GroupedShapes {
  category: string
  shapes: ShapeDefinition[]
  revision?: number
}

export function useShapeSearch(query: string): GroupedShapes[] {
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    const unsub1 = registryEvents.onPackRegistered(() => setRevision(r => r + 1))
    const unsub2 = registryEvents.onPackUnregistered(() => setRevision(r => r + 1))
    return () => { unsub1(); unsub2() }
  }, [])

  // revision is intentionally read to trigger re-evaluation when packs change
  void revision

  const q = query.trim().toLowerCase()
  const all = shapeRegistry.getAll()
  const filtered = q
    ? all.filter(d => d.displayName.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))
    : all

  const map = new Map<string, ShapeDefinition[]>()
  for (const def of filtered) {
    const list = map.get(def.category) ?? []
    list.push(def)
    map.set(def.category, list)
  }

  return Array.from(map.entries()).map(([category, shapes]) => ({ category, shapes }))
}
