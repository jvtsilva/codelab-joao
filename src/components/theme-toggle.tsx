'use client'

import { useCallback, useSyncExternalStore } from 'react'

type Theme = 'dark' | 'light'

const STORAGE_KEY = 'codelab_joao_theme'

function readStoredTheme(): Theme | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') {
      return saved
    }
  } catch {
    // Ignora bloqueio de storage no navegador
  }
  return null
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
  document.documentElement.style.colorScheme = theme
  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Ignora bloqueio de storage no navegador
  }
}

function subscribeTheme(onStoreChange: () => void) {
  if (typeof document === 'undefined') {
    return () => {}
  }

  const observer = new MutationObserver(() => {
    onStoreChange()
  })

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })

  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY) {
      onStoreChange()
    }
  }

  window.addEventListener('storage', handleStorage)

  return () => {
    observer.disconnect()
    window.removeEventListener('storage', handleStorage)
  }
}

function getThemeSnapshot(): Theme {
  if (typeof document === 'undefined') {
    return 'dark'
  }

  const currentAttr = document.documentElement.getAttribute('data-theme')
  if (currentAttr === 'light' || currentAttr === 'dark') {
    return currentAttr
  }

  const saved = readStoredTheme()
  if (saved) {
    return saved
  }

  return 'dark'
}

function getServerThemeSnapshot(): Theme {
  return 'dark'
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  )

  const handleToggle = useCallback(() => {
    const current = getThemeSnapshot()
    const next: Theme = current === 'dark' ? 'light' : 'dark'
    applyTheme(next)
  }, [])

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
