'use client'
import {createContext, useContext} from 'react'

export type Panel = 'palette' | 'compose' | number | null
export const Controls = createContext<{
  open: (panel: Panel) => void
  theme: string
  toggleTheme: () => void
  motion: boolean
  toggleMotion: () => void
} | null>(null)

export function useControls() {
  const value = useContext(Controls)
  if (!value) throw Error('Missing interactions provider')
  return value
}
