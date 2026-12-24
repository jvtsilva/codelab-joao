'use client'

import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useHoliday } from '@/components/HolidayProvider'
import { HomeAuthActions } from '@/components/home-auth-actions'
import { ThemeToggle } from '@/components/theme-toggle'

function SiteHeaderShell({
  pathname,
  isInteractive,
}: {
  pathname: string | null
  isInteractive: boolean
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { isChristmas } = useHoliday()

  useEffect(() => {
    if (!isInteractive) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    const mediaQuery = window.matchMedia('(min-width: 768px)')
    function handleViewportChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    mediaQuery.addEventListener('change', handleViewportChange)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      mediaQuery.removeEventListener('change', handleViewportChange)
    }
  }, [isInteractive])

  if (pathname === '/login' || pathname === '/cadastro') {
    return null
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  const isAulasActive =
    pathname === '/aulas' || (pathname ? pathname.startsWith('/aulas/') : false)
  const isDesafiosActive =
    pathname === '/desafios' || (pathname ? pathname.startsWith('/desafios/') : false)
  const isTerminalActive =
    pathname === '/terminal' || (pathname ? pathname.startsWith('/terminal/') : false)

  const navItemBase =
    'rounded-xl px-3.5 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]'
  const navItemActive =
    'border border-[var(--accent)]/35 bg-[var(--accent)]/12 text-[var(--accent)]'
  const navItemIdle =
    'text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]'

  return (
    <header className="z-40 border-b border-[var(--border)] bg-[var(--bg-elevated)]/95 shadow-xs">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeMenu}
          className="group inline-flex min-h-[38px] items-center gap-2 rounded-xl px-2 font-mono text-sm font-bold tracking-tight text-[var(--fg)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-[var(--accent)]/35 bg-[var(--accent)]/10 text-xs text-[var(--accent)] motion-safe:transition-transform motion-safe:duration-150 group-hover:border-[var(--accent)]">
            {isChristmas ? '🎄' : '>_'}
          </span>
          <span className="inline-flex items-center gap-2">
            <span>
              codelab_<span className="text-[var(--accent)]">joão</span>
            </span>
            {isChristmas && (
              <span className="hidden rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)] sm:inline-flex">
                Natal
              </span>
            )}
          </span>
        </Link>

        <nav aria-label="Menu principal" className="hidden md:flex items-center gap-2">
          <Link
            href="/aulas"
            aria-current={isAulasActive ? 'page' : undefined}
            className={`${navItemBase} ${isAulasActive ? navItemActive : navItemIdle}`}
          >
            Aulas
          </Link>
          <Link
            href="/desafios"
            aria-current={isDesafiosActive ? 'page' : undefined}
            className={`${navItemBase} ${isDesafiosActive ? navItemActive : navItemIdle}`}
          >
            Desafios
          </Link>
          <Link
            href="/terminal"
            aria-current={isTerminalActive ? 'page' : undefined}
            className={`${navItemBase} ${isTerminalActive ? navItemActive : navItemIdle}`}
          >
            Editor
          </Link>

          <div className="mx-1 h-5 w-px bg-[var(--border)]" aria-hidden="true" />

          <div className="[&_button]:inline-flex [&_button]:min-h-[36px] [&_button]:items-center [&_button]:gap-1.5 [&_button]:rounded-xl [&_button]:border [&_button]:border-[var(--border)] [&_button]:bg-[var(--bg)] [&_button]:px-3 [&_button]:py-1.5 [&_button]:font-sans [&_button]:text-sm [&_button]:font-medium [&_button]:text-[var(--fg-muted)] [&_button]:hover:border-[var(--accent)] [&_button]:hover:bg-[var(--bg-subtle)] [&_button]:hover:text-[var(--fg)] [&_button]:focus-visible:outline-none [&_button]:focus-visible:ring-2 focus-visible:ring-[var(--accent)] [&_button]:cursor-pointer">
            <ThemeToggle />
          </div>

          <Suspense
            fallback={
              <span className="px-2 text-xs text-[var(--fg-muted)]">Carregando...</span>
            }
          >
            <HomeAuthActions variant="header" />
          </Suspense>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <div className="[&_button]:inline-flex [&_button]:h-10 [&_button]:items-center [&_button]:gap-1.5 [&_button]:rounded-xl [&_button]:border [&_button]:border-[var(--border)] [&_button]:bg-[var(--bg)] [&_button]:px-3 [&_button]:font-sans [&_button]:text-xs [&_button]:font-medium [&_button]:text-[var(--fg-muted)] [&_button]:hover:border-[var(--accent)] [&_button]:hover:text-[var(--fg)] [&_button]:focus-visible:outline-none [&_button]:focus-visible:ring-2 focus-visible:ring-[var(--accent)] [&_button]:cursor-pointer">
            <ThemeToggle />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
          >
            {menuOpen ? (
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Menu principal mobile"
          className="border-t border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-4 sm:px-6 lg:px-8 md:hidden"
        >
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-1.5">
            <Link
              href="/aulas"
              onClick={closeMenu}
              aria-current={isAulasActive ? 'page' : undefined}
              className={`min-h-[42px] flex items-center ${navItemBase} ${
                isAulasActive ? navItemActive : navItemIdle
              }`}
            >
              Aulas
            </Link>
            <Link
              href="/desafios"
              onClick={closeMenu}
              aria-current={isDesafiosActive ? 'page' : undefined}
              className={`min-h-[42px] flex items-center ${navItemBase} ${
                isDesafiosActive ? navItemActive : navItemIdle
              }`}
            >
              Desafios
            </Link>
            <Link
              href="/terminal"
              onClick={closeMenu}
              aria-current={isTerminalActive ? 'page' : undefined}
              className={`min-h-[42px] flex items-center ${navItemBase} ${
                isTerminalActive ? navItemActive : navItemIdle
              }`}
            >
              Editor
            </Link>

            <div className="mt-1.5 border-t border-[var(--border)] pt-3" onClick={closeMenu}>
              <Suspense
                fallback={
                  <span className="px-3 text-xs text-[var(--fg-muted)]">
                    Carregando...
                  </span>
                }
              >
                <HomeAuthActions variant="header" />
              </Suspense>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}

function SiteHeaderDynamic() {
  const pathname = usePathname()
  return <SiteHeaderShell pathname={pathname} isInteractive />
}

export function SiteHeader() {
  return (
    <Suspense fallback={<SiteHeaderShell pathname={null} isInteractive={false} />}>
      <SiteHeaderDynamic />
    </Suspense>
  )
}

export default SiteHeader
