import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { RadialMenu } from '../RadialMenu'
import type { RadialMenuConfig } from '../types'

const config: RadialMenuConfig = {
  radius: 60,
  segments: [
    { id: 'convert', icon: '⬡', label: 'Convert', description: 'Convert shape' },
    { id: 'delete',  icon: '✕', label: 'Delete',  description: 'Delete shape', secondary: true },
    { id: 'style',   icon: '🎨', label: 'Style',  description: 'Style shape' },
  ],
}

describe('RadialMenu', () => {
  it('SC-1: does not render when isOpen is false', () => {
    render(<RadialMenu config={config} position={{ x: 100, y: 100 }} isOpen={false} onAction={vi.fn()} onClose={vi.fn()} />)
    expect(screen.queryByTestId('radial-menu')).toBeNull()
  })

  it('SC-2: renders all segments when open', () => {
    render(<RadialMenu config={config} position={{ x: 100, y: 100 }} isOpen onAction={vi.fn()} onClose={vi.fn()} />)
    expect(screen.getAllByRole('menuitem')).toHaveLength(3)
  })

  it('SC-3: calls onAction with segment id on click', () => {
    const onAction = vi.fn()
    render(<RadialMenu config={config} position={{ x: 100, y: 100 }} isOpen onAction={onAction} onClose={vi.fn()} />)
    fireEvent.click(screen.getByText('Convert'))
    expect(onAction).toHaveBeenCalledWith('convert')
  })

  it('SC-4: calls onClose when Escape is pressed', () => {
    const onClose = vi.fn()
    render(<RadialMenu config={config} position={{ x: 100, y: 100 }} isOpen onAction={vi.fn()} onClose={onClose} />)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onClose).toHaveBeenCalled()
  })

  it('SC-5: segments have aria-label from description', () => {
    render(<RadialMenu config={config} position={{ x: 100, y: 100 }} isOpen onAction={vi.fn()} onClose={vi.fn()} />)
    expect(screen.getByRole('menuitem', { name: 'Convert shape' })).toBeDefined()
  })

  it('SC-6: disabled segment does not trigger onAction', () => {
    const onAction = vi.fn()
    const cfgWithDisabled: RadialMenuConfig = {
      ...config,
      segments: [{ id: 'x', icon: '✕', label: 'X', description: 'X', disabled: true }],
    }
    render(<RadialMenu config={cfgWithDisabled} position={{ x: 100, y: 100 }} isOpen onAction={onAction} onClose={vi.fn()} />)
    fireEvent.click(screen.getByRole('menuitem'))
    expect(onAction).not.toHaveBeenCalled()
  })
})
