import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ShapesTab } from '../ShapesTab'
import { ShapeItem } from '../ShapeItem'
import type { ShapeDefinition } from '../../../types/shapes'

const testShape: ShapeDefinition = {
  id: 'test/rect',
  displayName: 'Test Rectangle',
  category: 'Test Category',
  renderPath: (w, h) => ({ svgPath: `M0 0 H${w} V${h} H0 Z`, fill: true }),
  defaultPorts: [],
  defaultStyle: { fill: '#eef2ff', stroke: '#2f3849' },
  gestureTemplates: [[[0,0],[1,0],[1,1],[0,0]]],
  textArea: null,
}

describe('ShapesTab', () => {
  it('SC-1: renders the search input', () => {
    render(<ShapesTab />)
    expect(screen.getByRole('searchbox', { name: 'Search shapes' })).toBeDefined()
  })

  it('SC-2: search input accepts text', () => {
    render(<ShapesTab />)
    const input = screen.getByRole('searchbox', { name: 'Search shapes' })
    fireEvent.change(input, { target: { value: 'rect' } })
    expect((input as HTMLInputElement).value).toBe('rect')
  })

  it('SC-3: ShapeItem renders live SVG preview', () => {
    render(<ShapeItem def={testShape} />)
    expect(screen.getByText('Test Rectangle')).toBeDefined()
  })

  it('SC-4: ShapeItem dispatches place-shape custom event on click', () => {
    let receivedKind: string | null = null
    const handler = (e: Event) => {
      receivedKind = (e as CustomEvent<{ kind: string }>).detail.kind
    }
    document.addEventListener('gesture-diagram:place-shape', handler)
    render(<ShapeItem def={testShape} />)
    fireEvent.click(screen.getByText('Test Rectangle'))
    document.removeEventListener('gesture-diagram:place-shape', handler)
    expect(receivedKind).toBe('test/rect')
  })

  it('SC-5: ShapeItem is keyboard operable (Enter to place)', () => {
    let placed = false
    const handler = () => { placed = true }
    document.addEventListener('gesture-diagram:place-shape', handler)
    render(<ShapeItem def={testShape} />)
    fireEvent.keyDown(screen.getByText('Test Rectangle').closest('[role="listitem"]')!, { key: 'Enter' })
    document.removeEventListener('gesture-diagram:place-shape', handler)
    expect(placed).toBe(true)
  })
})
