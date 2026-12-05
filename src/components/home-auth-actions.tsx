'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

interface HomeAuthActionsProps {
  variant: 'header' | 'hero'
}

export function HomeAuthActions({ variant }: HomeAuthActionsProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)
  const [signingOut, setSigningOut] = useState(false)

  useEffect(() => {
    let active = true
    const supabase = createClient()

    async function checkSession() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (!active) return
        setAuthenticated(Boolean(user))
      } catch {
        if (!active) return
        setAuthenticated(false)
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void checkSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return
      setAuthenticated(Boolean(session?.user))
      setLoading(false)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  async function handleSignOut() {
    setSigningOut(true)
    try {
      const supabase = createClient()
      await supabase.auth.signOut()
    } finally {
      setAuthenticated(false)
      setSigningOut(false)
      router.replace('/')
      router.refresh()
    }
  }

  if (loading) {
    return null
  }

  if (variant === 'header') {
    if (authenticated) {
      return (
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <Link
            href="/dashboard"
            className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2 text-center text-xs font-semibold text-[var(--fg)] hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            Painel
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-[var(--border)] px-3.5 py-2 text-center text-xs font-medium text-[var(--fg-muted)] hover:border-rose-500/50 hover:text-rose-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-50 cursor-pointer"
          >
            {signingOut ? 'Saindo...' : 'Sair'}
          </button>
        </div>
      )
    }

    return (
      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <Link
          href="/login"
          className="inline-flex min-h-[38px] items-center justify-center rounded-xl px-3.5 py-2 text-center text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          Entrar
        </Link>
        <Link
          href="/cadastro"
          className="inline-flex min-h-[38px] items-center justify-center rounded-xl bg-[var(--accent)] px-3.5 py-2 text-center text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          Criar conta
        </Link>
      </div>
    )
  }

  // variant === 'hero'
  if (authenticated) {
    return (
      <Link
        href="/dashboard"
        className="inline-flex w-full items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-center text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:w-auto"
      >
        Ir para o painel →
      </Link>
    )
  }

  return (
    <Link
      href="/cadastro"
      className="inline-flex w-full items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-center text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:w-auto"
    >
      Criar conta grátis
    </Link>
  )
}