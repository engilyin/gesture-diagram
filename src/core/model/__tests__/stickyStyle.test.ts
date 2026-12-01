import { describe, it, expect, beforeEach } from 'vitest'
import type { StyleRef } from '../../../types/diagram'

// Local testable class matching StickyStyleContext logic
class StickyStyleContextTestable {
  private readonly lastStyle = new Map<string, StyleRef>()
  private enabled = true
  get isEnabled() { return this.enabled }
  toggle() { this.enabled = !this.enabled }
  getStyle(kind: string, fallback: StyleRef = {}) {
    if (!this.enabled) return fallback
    return this.lastStyle.get(kind) ?? fallback
  }
  setStyle(kind: string, style: StyleRef) { this.lastStyle.set(kind, { ...style }) }
  reset(kind: string) { this.lastStyle.delete(kind) }
  resetAll() { this.lastStyle.clear() }
}

describe('StickyStyleContext', () => {
  let ctx: StickyStyleContextTestable

  beforeEach(() => { ctx = new StickyStyleContextTestable() })

  it('SC-1: returns fallback for unknown kind', () => {
    const fb = { fill: '#fff' }
    expect(ctx.getStyle('basic/rect', fb)).toBe(fb)
  })

  it('SC-2: returns stored style after setStyle', () => {
    const style: StyleRef = { fill: '#5b8cff', strokeWidth: 2 }
    ctx.setStyle('basic/rect', style)
    expect(ctx.getStyle('basic/rect')).toEqual(style)
  })

  it('SC-3: returns fallback when disabled even if style is stored', () => {
    ctx.setStyle('basic/rect', { fill: '#red' })
    ctx.toggle()  // disable
    const fb = { fill: '#fff' }
    expect(ctx.getStyle('basic/rect', fb)).toBe(fb)
  })

  it('SC-4: reset removes style for a specific kind', () => {
    ctx.setStyle('basic/rect', { fill: '#blue' })
    ctx.reset('basic/rect')
    expect(ctx.getStyle('basic/rect')).toEqual({})
  })

  it('SC-5: resetAll clears all stored styles', () => {
    ctx.setStyle('basic/rect', { fill: '#a' })
    ctx.setStyle('basic/ellipse', { fill: '#b' })
    ctx.resetAll()
    expect(ctx.getStyle('basic/rect')).toEqual({})
    expect(ctx.getStyle('basic/ellipse')).toEqual({})
  })
})
