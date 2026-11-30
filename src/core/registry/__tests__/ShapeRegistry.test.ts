import { describe, it, expect } from 'vitest'
import { ShapeRegistry } from '../ShapeRegistry'
import type { ShapeDefinition } from '../../../types/shapes'

function makeShape(id: string): ShapeDefinition {
  return {
    id,
    displayName: id,
    category: 'Test',
    renderPath: (w, h) => ({ svgPath: `M0 0 H${w} V${h} H0 Z`, fill: true }),
    defaultPorts: [],
    defaultStyle: {},
    gestureTemplates: [[[0,0],[1,0],[1,1],[0,0]]],
    textArea: null,
  }
}

describe('ShapeRegistry', () => {
  it('SC-1: registers and retrieves a shape definition', () => {
    const reg = new ShapeRegistry()
    const def = makeShape('test/rect')
    reg.register(def)
    expect(reg.get('test/rect')).toBe(def)
    expect(reg.has('test/rect')).toBe(true)
  })

  it('SC-2: registerPack registers all shapes in the pack', () => {
    const reg = new ShapeRegistry()
    reg.registerPack({
      name: 'test', version: '1.0.0', license: 'MIT',
      shapes: [makeShape('test/a'), makeShape('test/b')],
    })
    expect(reg.getAll()).toHaveLength(2)
  })

  it('SC-3: unknown id returns undefined gracefully', () => {
    const reg = new ShapeRegistry()
    expect(reg.get('nonexistent/shape')).toBeUndefined()
    expect(reg.has('nonexistent/shape')).toBe(false)
  })

  it('SC-4: unregisterPack removes shapes with matching prefix', () => {
    const reg = new ShapeRegistry()
    reg.registerPack({
      name: 'mypkg', version: '1.0.0', license: 'MIT',
      shapes: [makeShape('mypkg/x'), makeShape('mypkg/y')],
    })
    reg.register(makeShape('other/z'))
    reg.unregisterPack('mypkg')
    expect(reg.has('mypkg/x')).toBe(false)
    expect(reg.has('mypkg/y')).toBe(false)
    expect(reg.has('other/z')).toBe(true)
  })

  it('SC-5: getByCategory returns shapes matching category', () => {
    const reg = new ShapeRegistry()
    const a = { ...makeShape('x/a'), category: 'Alpha' }
    const b = { ...makeShape('x/b'), category: 'Beta' }
    reg.register(a)
    reg.register(b)
    expect(reg.getByCategory('Alpha')).toHaveLength(1)
    expect(reg.getByCategory('Alpha')[0]).toBe(a)
  })
})
