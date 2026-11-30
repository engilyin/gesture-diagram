import { describe, it, expect } from 'vitest'
import { renameKindsToNamespaced } from '../migrations'

describe('renameKindsToNamespaced', () => {
  it('SC-1: maps "rect" kind to "basic/rect"', () => {
    const doc = { version: '1.1.0', elements: [{ id: '1', kind: 'rect', x: 0, y: 0, width: 100, height: 60 }] }
    const result = renameKindsToNamespaced(doc as unknown as Record<string, unknown>)
    const elements = result.elements as Array<{ kind: string }>
    expect(elements[0].kind).toBe('basic/rect')
  })

  it('SC-2: maps "ellipse" kind to "basic/ellipse"', () => {
    const doc = { elements: [{ id: '2', kind: 'ellipse', x: 0, y: 0, width: 80, height: 80 }] }
    const result = renameKindsToNamespaced(doc as unknown as Record<string, unknown>)
    const elements = result.elements as Array<{ kind: string }>
    expect(elements[0].kind).toBe('basic/ellipse')
  })

  it('SC-3: leaves already-namespaced kinds untouched', () => {
    const doc = { elements: [{ id: '3', kind: 'basic/rect', x: 0, y: 0, width: 100, height: 60 }] }
    const result = renameKindsToNamespaced(doc as unknown as Record<string, unknown>)
    const elements = result.elements as Array<{ kind: string }>
    expect(elements[0].kind).toBe('basic/rect')
  })

  it('SC-4: does not mutate the original document', () => {
    const original = { elements: [{ id: '4', kind: 'diamond' }] }
    const result = renameKindsToNamespaced(original as unknown as Record<string, unknown>)
    const originalElements = original.elements as Array<{ kind: string }>
    expect(originalElements[0].kind).toBe('diamond')
    const resultElements = result.elements as Array<{ kind: string }>
    expect(resultElements[0].kind).toBe('basic/diamond')
  })

  it('SC-5: returns document unchanged if no elements array', () => {
    const doc = { version: '1.1.0' }
    const result = renameKindsToNamespaced(doc)
    expect(result).toEqual(doc)
  })
})
