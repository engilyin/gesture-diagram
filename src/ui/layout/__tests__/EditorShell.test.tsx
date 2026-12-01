import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { EditorShell } from '../EditorShell'

describe('EditorShell', () => {
  it('SC-1: renders 3 panels (sidebar, canvas, inspector)', () => {
    render(<EditorShell canvas={<div>canvas</div>} />)
    expect(screen.getByTestId('left-sidebar')).toBeDefined()
    expect(screen.getByTestId('canvas-area')).toBeDefined()
    expect(screen.getByTestId('right-inspector')).toBeDefined()
  })

  it('SC-2: dark mode toggles data-theme attribute', () => {
    render(<EditorShell canvas={<div>canvas</div>} />)
    const shell = screen.getByTestId('editor-shell')
    expect(shell.getAttribute('data-theme')).toBe('light')
    fireEvent.click(screen.getByTestId('theme-toggle'))
    expect(shell.getAttribute('data-theme')).toBe('dark')
  })

  it('SC-3: sidebar has Layers and Shapes tabs', () => {
    render(<EditorShell canvas={<div />} />)
    expect(screen.getByRole('tab', { name: 'Layers' })).toBeDefined()
    expect(screen.getByRole('tab', { name: 'Shapes' })).toBeDefined()
  })

  it('SC-4: inspector shows empty state when no content given', () => {
    render(<EditorShell canvas={<div />} />)
    expect(screen.getByText(/Select an element/i)).toBeDefined()
  })

  it('SC-5: inspector renders provided content', () => {
    render(<EditorShell canvas={<div />} inspectorContent={<span>Props here</span>} />)
    expect(screen.getByText('Props here')).toBeDefined()
  })
})
