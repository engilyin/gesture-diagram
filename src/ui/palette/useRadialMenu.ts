import { useState, useCallback } from 'react'

interface RadialMenuState {
  isOpen: boolean
  position: { x: number; y: number }
}

export function useRadialMenu() {
  const [state, setState] = useState<RadialMenuState>({ isOpen: false, position: { x: 0, y: 0 } })

  const open = useCallback((x: number, y: number) => {
    setState({ isOpen: true, position: { x, y } })
  }, [])

  const close = useCallback(() => {
    setState(s => ({ ...s, isOpen: false }))
  }, [])

  return { isOpen: state.isOpen, position: state.position, open, close }
}
