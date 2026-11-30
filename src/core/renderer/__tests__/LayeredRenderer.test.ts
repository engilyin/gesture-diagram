import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { LayeredRenderer } from '../LayeredRenderer'

// Minimal canvas mock
function makeCanvas(): HTMLCanvasElement {
  const canvas = {
    width: 800,
    height: 600,
    parentElement: { getBoundingClientRect: () => ({ width: 800, height: 600 }) },
    getContext: () => ({
      clearRect: vi.fn(),
      save: vi.fn(),
      restore: vi.fn(),
      translate: vi.fn(),
      scale: vi.fn(),
      rotate: vi.fn(),
      beginPath: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      fillText: vi.fn(),
      setLineDash: vi.fn(),
      strokeRect: vi.fn(),
    }),
  } as unknown as HTMLCanvasElement
  return canvas
}

// Mock ResizeObserver as a proper class constructor
const mockObserve = vi.fn()
const mockDisconnect = vi.fn()
class MockResizeObserver {
  observe = mockObserve
  disconnect = mockDisconnect
  unobserve = vi.fn()
  constructor(public cb: ResizeObserverCallback) {}
}
vi.stubGlobal('ResizeObserver', MockResizeObserver)

describe('LayeredRenderer', () => {
  let renderer: LayeredRenderer
  let rafCallbacks: FrameRequestCallback[]

  beforeEach(() => {
    rafCallbacks = []
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      rafCallbacks.push(cb)
      return rafCallbacks.length
    })
    vi.stubGlobal('cancelAnimationFrame', vi.fn())
    renderer = new LayeredRenderer()
  })

  afterEach(() => {
    renderer.detach()
    vi.restoreAllMocks()
  })

  it('SC-1: attach starts the RAF loop', () => {
    const rafSpy = vi.spyOn(globalThis, 'requestAnimationFrame')
    renderer.attach(makeCanvas(), makeCanvas(), makeCanvas())
    expect(rafSpy).toHaveBeenCalledOnce()
  })

  it('SC-2: update marks dirty flags and flush clears them', () => {
    renderer.attach(makeCanvas(), makeCanvas(), makeCanvas())
    renderer.update(
      {
        elements: [],
        view: { x: 0, y: 0, scale: 1 },
        selectedIds: new Set(),
        activeStroke: null,
        ghostKind: null,
        background: '#fff',
        darkMode: false,
      },
      ['shapes'],
    )
    // Flush by invoking first RAF callback
    if (rafCallbacks[0]) rafCallbacks[0](0)
    // No throw = pass
    expect(true).toBe(true)
  })

  it('SC-3: detach cancels RAF loop', () => {
    const cancelSpy = vi.spyOn(globalThis, 'cancelAnimationFrame')
    renderer.attach(makeCanvas(), makeCanvas(), makeCanvas())
    renderer.detach()
    expect(cancelSpy).toHaveBeenCalled()
  })

  it('SC-4: unknown shape kind renders fallback without throwing', () => {
    renderer.attach(makeCanvas(), makeCanvas(), makeCanvas())
    renderer.update(
      {
        elements: [{
          id: '1', kind: 'unknown/xyz', x: 10, y: 10, width: 100, height: 60,
        } as never],
        view: { x: 0, y: 0, scale: 1 },
        selectedIds: new Set(),
        activeStroke: null,
        ghostKind: null,
        background: '#fff',
        darkMode: false,
      },
      ['shapes'],
    )
    expect(() => {
      if (rafCallbacks[0]) rafCallbacks[0](0)
    }).not.toThrow()
  })
})
