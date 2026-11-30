import { useState } from 'react'
import './EditorShell.css'

interface EditorShellProps {
  /** Center canvas area */
  canvas: React.ReactNode
  inspectorContent?: React.ReactNode
}

export function EditorShell({ canvas, inspectorContent }: EditorShellProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [activeTab, setActiveTab] = useState<'layers' | 'shapes'>('shapes')
  const [zoom, setZoom] = useState(1)

  return (
    <div
      className="editor-shell"
      data-theme={theme}
      data-testid="editor-shell"
    >
      {/* Top toolbar */}
      <header className="editor-topbar">
        <span className="editor-topbar__brand">gesture-diagram</span>

        <div className="editor-topbar__group" aria-label="Undo/redo">
          <button type="button" className="tb-btn" title="Undo (Ctrl+Z)" aria-label="Undo">↩</button>
          <button type="button" className="tb-btn" title="Redo (Ctrl+Y)" aria-label="Redo">↪</button>
        </div>

        <div className="editor-topbar__sep" role="separator" />

        <div className="editor-topbar__group" aria-label="Zoom controls">
          <button type="button" className="tb-btn" title="Zoom out" onClick={() => setZoom(z => Math.max(0.1, +(z - 0.1).toFixed(1)))}>−</button>
          <span className="tb-zoom-display" aria-label={`Zoom ${Math.round(zoom * 100)}%`}>
            {Math.round(zoom * 100)}%
          </span>
          <button type="button" className="tb-btn" title="Zoom in" onClick={() => setZoom(z => Math.min(4, +(z + 0.1).toFixed(1)))}>+</button>
          <button type="button" className="tb-btn" title="Fit to content" aria-label="Fit to content">⊡</button>
        </div>

        <div className="editor-topbar__spacer" />

        <button
          type="button"
          className="tb-btn"
          title="Toggle dark mode"
          aria-label="Toggle dark mode"
          onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
          data-testid="theme-toggle"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </header>

      {/* 3-panel workspace */}
      <div className="editor-workspace">
        {/* Left sidebar */}
        <aside className="editor-sidebar" aria-label="Left sidebar" data-testid="left-sidebar">
          <div className="editor-sidebar__tabs" role="tablist">
            <button
              role="tab"
              type="button"
              className={`editor-sidebar__tab ${activeTab === 'layers' ? 'editor-sidebar__tab--active' : ''}`}
              aria-selected={activeTab === 'layers'}
              onClick={() => setActiveTab('layers')}
            >
              Layers
            </button>
            <button
              role="tab"
              type="button"
              className={`editor-sidebar__tab ${activeTab === 'shapes' ? 'editor-sidebar__tab--active' : ''}`}
              aria-selected={activeTab === 'shapes'}
              onClick={() => setActiveTab('shapes')}
            >
              Shapes
            </button>
          </div>
          <div className="editor-sidebar__content" role="tabpanel" aria-label={activeTab}>
            {/* Tab content provided by later stories (NEW07, NEW08) */}
            <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
              {activeTab === 'layers' ? 'Layer panel — coming in Phase 1' : 'Shape library — coming in STORY-NEW08'}
            </p>
          </div>
        </aside>

        {/* Canvas */}
        <main className="editor-canvas-area" aria-label="Diagram canvas" data-testid="canvas-area">
          {canvas}
        </main>

        {/* Right inspector */}
        <aside className="editor-inspector" aria-label="Inspector" data-testid="right-inspector">
          {inspectorContent ?? (
            <p className="editor-inspector__empty">Select an element to inspect its properties.</p>
          )}
        </aside>
      </div>
    </div>
  )
}
