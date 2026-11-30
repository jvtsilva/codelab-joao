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
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!active) return
      setAuthenticated(Boolean(user))
      setLoading(false)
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
    const supabase = createClient()
    await supabase.auth.signOut()
    setAuthenticated(false)
    setSigningOut(false)
    router.push('/')
    router.refresh()
  }

  if (loading) {
    return null
  }

  if (variant === 'header') {
    if (authenticated) {
      return (
        <div className="flex flex-col md:flex-row md:items-center gap-2">
          <Link
            href="/dashboard"
            className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2 text-center text-xs font-semibold text-[var(--fg)] transition hover:border-[var(--accent)]"
          >
            Painel
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="rounded-lg border border-[var(--border)] px-3.5 py-2 text-center text-xs font-medium text-[var(--fg-muted)] transition hover:border-red-500/50 hover:text-red-500 disabled:opacity-50"
          >
            {signingOut ? 'Saindo...' : 'Sair'}
          </button>
        </div>
      )
    }

    return (
      <div className="flex flex-col md:flex-row md:items-center gap-2">
        <Link
          href="/login"
          className="rounded-lg px-3.5 py-2 text-center text-xs font-medium text-[var(--fg-muted)] transition hover:text-[var(--fg)]"
        >
          Entrar
        </Link>
        <Link
          href="/cadastro"
          className="rounded-lg bg-[var(--accent)] px-3.5 py-2 text-center text-xs font-semibold text-[var(--accent-fg)] transition hover:bg-[var(--accent-hover)]"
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
        className="w-full sm:w-auto text-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--fg)] transition hover:border-[var(--accent)]"
      >
        Ir para o painel →
      </Link>
    )
  }

  return (
    <Link
      href="/cadastro"
      className="w-full sm:w-auto text-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--fg)] transition hover:border-[var(--accent)]"
    >
      Criar conta grátis
    </Link>
  )
}