import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const getInitial = (): Theme => {
  const saved = localStorage.getItem('sanjana-theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitial)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('sanjana-theme', theme)
  }, [theme])
  const toggle = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  return { theme, toggle }
}
