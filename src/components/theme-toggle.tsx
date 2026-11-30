'use client'

import { useEffect, useState } from 'react'

type Theme = 'dark' | 'light'

const STORAGE_KEY = 'codelab_joao_theme'

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
  document.documentElement.style.colorScheme = theme
  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Ignora bloqueio de storage no navegador
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const currentAttr = document.documentElement.getAttribute('data-theme')
    if (currentAttr === 'light' || currentAttr === 'dark') {
      setTheme(currentAttr)
      return
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'light' || saved === 'dark') {
        applyTheme(saved)
        setTheme(saved)
        return
      }
    } catch {
      // Ignora bloqueio de storage
    }

    applyTheme('dark')
  }, [])

  function handleToggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    setTheme(next)
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Alternar tema claro e escuro"
      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] transition hover:border-[var(--accent)] hover:text-[var(--fg)] cursor-pointer"
    >
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
      <span>{theme === 'dark' ? 'Claro' : 'Escuro'}</span>
    </button>
  )
}