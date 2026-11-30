import { describe, it, expect, vi, beforeEach } from 'vitest'
import { loadShapePackFromManifest, unloadShapePack } from '../packLoader'
import { shapeRegistry } from '../ShapeRegistry'
import { registryEvents } from '../registryEvents'

function makeValidManifest() {
  return {
    name: 'test-pack',
    version: '1.0.0',
    license: 'MIT',
    shapes: [
      {
        id: 'test-pack/circle',
        displayName: 'Circle',
        category: 'Test',
        renderPath: (w: number, h: number) => ({ svgPath: `M${w/2} 0 A${w/2} ${h/2} 0 1 1 ${w/2-0.001} 0 Z`, fill: true }),
        defaultPorts: [],
        defaultStyle: {},
        gestureTemplates: [[[0,0],[1,0],[1,1],[0,0]]],
        textArea: null,
      },
    ],
  }
}

describe('packLoader', () => {
  beforeEach(() => {
    shapeRegistry.unregisterPack('test-pack')
  })

  it('SC-1: registers shapes from a valid manifest', async () => {
    await loadShapePackFromManifest(makeValidManifest())
    expect(shapeRegistry.has('test-pack/circle')).toBe(true)
  })

  it('SC-2: emits onPackRegistered event after load', async () => {
    const listener = vi.fn()
    const unsub = registryEvents.onPackRegistered(listener)
    await loadShapePackFromManifest(makeValidManifest())
    expect(listener).toHaveBeenCalledWith('test-pack')
    unsub()
  })

  it('SC-3: rejects manifest missing name field', async () => {
    await expect(loadShapePackFromManifest({ version: '1.0.0', license: 'MIT', shapes: [] }))
      .rejects.toThrow('missing "name"')
  })

  it('SC-4: rejects manifest with empty shapes array', async () => {
    await expect(loadShapePackFromManifest({ name: 'x', version: '1.0.0', license: 'MIT', shapes: [] }))
      .rejects.toThrow('empty')
  })

  it('SC-5: rejects shape without renderPath function', async () => {
    const badManifest = {
      name: 'bad-pack',
      version: '1.0.0',
      license: 'MIT',
      shapes: [{ id: 'bad-pack/x', gestureTemplates: [] }],
    }
    await expect(loadShapePackFromManifest(badManifest)).rejects.toThrow('renderPath')
  })

  it('SC-6: unloadShapePack removes shapes and emits event', async () => {
    await loadShapePackFromManifest(makeValidManifest())
    const listener = vi.fn()
    const unsub = registryEvents.onPackUnregistered(listener)
    unloadShapePack('test-pack')
    expect(shapeRegistry.has('test-pack/circle')).toBe(false)
    expect(listener).toHaveBeenCalledWith('test-pack')
    unsub()
  })
})
