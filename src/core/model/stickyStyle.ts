import type { StyleRef } from '../../types/diagram'

class StickyStyleContext {
  private readonly lastStyle = new Map<string, StyleRef>()
  private enabled = true

  get isEnabled(): boolean { return this.enabled }

  toggle(): void { this.enabled = !this.enabled }

  getStyle(kind: string, fallback: StyleRef = {}): StyleRef {
    if (!this.enabled) return fallback
    return this.lastStyle.get(kind) ?? fallback
  }

  setStyle(kind: string, style: StyleRef): void {
    this.lastStyle.set(kind, { ...style })
  }

  reset(kind: string): void {
    this.lastStyle.delete(kind)
  }

  resetAll(): void {
    this.lastStyle.clear()
  }
}

export const stickyStyleContext = new StickyStyleContext()
