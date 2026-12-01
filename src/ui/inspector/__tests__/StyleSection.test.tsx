import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { StyleSection } from '../StyleSection'
import type { StyleRef } from '../../../types/diagram'

describe('StyleSection', () => {
  const baseStyle: StyleRef = { fill: '#ffffff', stroke: '#1a2444', strokeWidth: 2, opacity: 1 }

  it('SC-1: renders style-section with presets', () => {
    render(<StyleSection style={baseStyle} kind="basic/rect" onChange={vi.fn()} />)
    expect(screen.getByTestId('style-section')).toBeDefined()
    expect(screen.getByTestId('style-presets')).toBeDefined()
  })

  it('SC-2: clicking a fill swatch calls onChange with fill color', () => {
    const onChange = vi.fn()
    render(<StyleSection style={baseStyle} kind="basic/rect" onChange={onChange} />)
    const swatches = screen.getAllByRole('button', { name: /Fill #/i })
    fireEvent.click(swatches[0])
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ fill: expect.any(String) }))
  })

  it('SC-3: clicking a preset calls onChange with preset style', () => {
    const onChange = vi.fn()
    render(<StyleSection style={baseStyle} kind="basic/rect" onChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: 'Filled' }))
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ fill: '#5b8cff' }))
  })

  it('SC-4: opacity slider fires onChange with updated opacity', () => {
    const onChange = vi.fn()
    render(<StyleSection style={baseStyle} kind="basic/rect" onChange={onChange} />)
    fireEvent.change(screen.getByLabelText(/Opacity/i), { target: { value: '0.5' } })
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ opacity: 0.5 }))
  })

  it('SC-5: stroke width select fires onChange', () => {
    const onChange = vi.fn()
    render(<StyleSection style={baseStyle} kind="basic/rect" onChange={onChange} />)
    fireEvent.change(screen.getByRole('combobox', { name: 'Stroke width' }), { target: { value: '4' } })
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ strokeWidth: 4 }))
  })
})
