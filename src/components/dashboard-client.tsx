'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'
import { LESSONS } from '@/lib/lessons'
import { JS_CHALLENGES } from '@/data/challenges'

const LESSONS_STORAGE_KEY = 'codelab_joao_aulas_concluidas_v1'
const CHALLENGES_STORAGE_KEY = 'codelab_joao_desafios_concluidos_v1'

export function DashboardClient({ initialUser = null }: { initialUser?: User | null }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const statusParam = searchParams.get('status')

  const spotlightRef = useRef<HTMLDivElement | null>(null)
  const [user, setUser] = useState<User | null>(initialUser)
  const [checkedAuth, setCheckedAuth] = useState(Boolean(initialUser))

  // Estado de troca de senha
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [passwordFeedback, setPasswordFeedback] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)

  // Estado de exclusão de conta
  const [confirmDeleteText, setConfirmDeleteText] = useState('')
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [deleteFeedback, setDeleteFeedback] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    async function syncUser() {
      try {
        const supabase = createClient()
        const {
          data: { session },
        } = await supabase.auth.getSession()

        if (!active) return

        if (session?.user) {
          setUser((prev) => prev ?? session.user)
          setCheckedAuth(true)
          return
        }

        const {
          data: { user: currentUser },
        } = await supabase.auth.getUser()

        if (!active) return

        if (!currentUser) {
          if (!initialUser) {
            setUser(null)
            setCheckedAuth(true)
            router.replace('/login?next=%2Fdashboard')
          } else {
            setCheckedAuth(true)
          }
          return
        }

        setUser(currentUser)
        setCheckedAuth(true)
      } catch {
        if (active) {
          setCheckedAuth(true)
          if (!initialUser) {
            router.replace('/login?next=%2Fdashboard')
          }
        }
      }
    }

    void syncUser()

    return () => {
      active = false
    }
  }, [initialUser, router])

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = spotlightRef.current
    if (!el) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100)
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100)
    el.style.background = `radial-gradient(620px circle at ${x}% ${y}%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 65%)`
  }

  async function handlePasswordChange(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setPasswordFeedback(null)

    if (newPassword.length < 8) {
      setPasswordFeedback({
        type: 'error',
        text: 'A nova senha deve ter pelo menos 8 caracteres.',
      })
      return
    }

    if (newPassword !== confirmPassword) {
      setPasswordFeedback({
        type: 'error',
        text: 'As senhas não conferem.',
      })
      return
    }

    setPasswordLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.updateUser({ password: newPassword })

      if (error) {
        setPasswordFeedback({
          type: 'error',
          text: error.message || 'Não foi possível atualizar a senha.',
        })
        return
      }

      setNewPassword('')
      setConfirmPassword('')
      setPasswordFeedback({
        type: 'success',
        text: 'Senha atualizada com sucesso.',
      })
    } catch {
      setPasswordFeedback({
        type: 'error',
        text: 'Erro inesperado ao atualizar a senha.',
      })
    } finally {
      setPasswordLoading(false)
    }
  }

  async function handleDeleteAccount(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setDeleteFeedback(null)

    if (confirmDeleteText.trim() !== 'EXCLUIR') {
      setDeleteFeedback('Digite EXCLUIR em letras maiúsculas para confirmar.')
      return
    }

    setDeleteLoading(true)
    try {
      const supabase = createClient()
      const {
        data: { session },
      } = await supabase.auth.getSession()

      const response = await fetch('/api/account/delete', {
        method: 'DELETE',
        headers: session?.access_token
          ? { Authorization: `Bearer ${session.access_token}` }
          : undefined,
      })
      const data = (await response.json().catch(() => ({}))) as { error?: string }

      if (!response.ok) {
        setDeleteFeedback(data.error || 'Não foi possível excluir a conta.')
        return
      }

      try {
        window.localStorage.removeItem(LESSONS_STORAGE_KEY)
        window.localStorage.removeItem(CHALLENGES_STORAGE_KEY)
      } catch {
        // Ignora erro de acesso ao localStorage
      }

      router.replace('/cadastro?status=conta-excluida')
    } catch {
      setDeleteFeedback('Erro de rede ao tentar excluir a conta.')
    } finally {
      setDeleteLoading(false)
    }
  }

  if (!checkedAuth || !user) {
    return null
  }

  const displayName =
    (user.user_metadata?.full_name as string | undefined) ||
    (user.user_metadata?.name as string | undefined) ||
    user.email?.split('@')[0] ||
    'Estudante'

  const avatarUrl =
    (user.user_metadata?.avatar_url as string | undefined) ||
    (user.user_metadata?.picture as string | undefined)

  return (
    <div onMouseMove={handleMouseMove} className="relative">
      {/* Spotlight que acompanha o cursor sem re-renderizar o componente */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(620px circle at 50% 25%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 65%)',
        }}
      />

      {/* Grade sutil de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] opacity-20 [mask-image:radial-gradient(ellipse_85%_80%_at_50%_30%,#000_35%,transparent_100%)]"
      />

      <section className="relative z-10 mx-auto w-full max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        {statusParam === 'bem-vindo' && (
          <div
            role="status"
            className="rounded-xl border border-[var(--success)]/40 bg-[var(--success)]/10 px-4 py-3 text-sm text-[var(--success)]"
          >
            Login realizado com sucesso! Seu ambiente está pronto.
          </div>
        )}

        {/* Cabeçalho do aluno + Snapshot do ambiente */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-7 shadow-xl">
              <div className="flex items-center gap-4 min-w-0">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 shrink-0 rounded-full border border-[var(--accent)]/40 object-cover shadow-md"
                  />
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/15 font-mono text-base font-bold text-[var(--accent)]">
                    {displayName.slice(0, 2).toUpperCase()}
                  </div>
                )}

                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    workspace ativo
                  </span>
                  <h1 className="mt-1.5 truncate text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
                    Olá, {displayName}
                  </h1>
                  {user.email && (
                    <p className="truncate font-mono text-xs sm:text-sm text-[var(--fg-muted)]">
                      {user.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link
                  href="/aulas"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)]"
                >
                  Ir para aulas ({LESSONS.length})
                </Link>
                <Link
                  href="/desafios"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] shadow-lg shadow-[var(--accent)]/20 hover:bg-[var(--accent-hover)]"
                >
                  Resolver desafios ({JS_CHALLENGES.length})
                </Link>
              </div>
            </div>
          </div>

          {/* Janela de código com resumo da trilha: oculta no celular, visível em telas maiores (lg+) */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-xl">
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-[var(--fg-muted)]">
                  codelab/<span className="text-[var(--fg)]">sessao.ts</span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-500">
                  ready
                </span>
              </div>

              <div className="overflow-x-auto px-4 py-4 font-mono text-xs leading-6">
                <p className="text-[var(--fg-muted)]">
                  <span className="text-[var(--accent)]">const</span>{' '}
                  <span className="text-[var(--fg)]">ambiente</span> = {'{'}
                </p>
                <p className="text-[var(--fg-muted)] pl-4">
                  aulasDisponiveis: <span className="text-emerald-400">{LESSONS.length}</span>,
                </p>
                <p className="text-[var(--fg-muted)] pl-4">
                  desafiosDisponiveis:{' '}
                  <span className="text-amber-400">{JS_CHALLENGES.length}</span>,
                </p>
                <p className="text-[var(--fg-muted)] pl-4">
                  modo: <span className="text-sky-400">&apos;livre&apos;</span>
                </p>
                <p className="text-[var(--fg-muted)]">{'}'}</p>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 font-mono text-[11px] text-[var(--fg-muted)]">
                <span>sem marcação obrigatória</span>
                <span className="text-[var(--accent)]">● online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Segurança & Conta: Trocar senha e Excluir conta */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Trocar senha */}
          <form
            onSubmit={handlePasswordChange}
            className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6 shadow-lg"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                segurança.auth
              </span>
              <h2 className="mt-1 text-base font-semibold text-[var(--fg)]">Trocar senha</h2>
              <p className="text-xs text-[var(--fg-muted)]">
                Defina ou atualize a senha da sua conta (mínimo de 8 caracteres).
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label
                  htmlFor="nova-senha"
                  className="mb-1 block font-mono text-xs text-[var(--fg-muted)]"
                >
                  Nova senha
                </label>
                <input
                  id="nova-senha"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  className="min-h-[42px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--fg)] outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label
                  htmlFor="confirmar-senha"
                  className="mb-1 block font-mono text-xs text-[var(--fg-muted)]"
                >
                  Confirmar nova senha
                </label>
                <input
                  id="confirmar-senha"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  className="min-h-[42px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--fg)] outline-none focus:border-[var(--accent)]"
                />
              </div>
            </div>

            {passwordFeedback && (
              <p
                role="status"
                className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                  passwordFeedback.type === 'success'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                    : 'border-rose-500/40 bg-rose-500/10 text-rose-400'
                }`}
              >
                {passwordFeedback.text}
              </p>
            )}

            <button
              type="submit"
              disabled={passwordLoading}
              className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] disabled:opacity-60 cursor-pointer"
            >
              {passwordLoading ? 'Salvando...' : 'Atualizar senha'}
            </button>
          </form>

          {/* Excluir conta */}
          <form
            onSubmit={handleDeleteAccount}
            className="space-y-4 rounded-2xl border border-rose-500/35 bg-[var(--bg-elevated)] p-5 sm:p-6 shadow-lg"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-rose-400">
                zona crítica · conta
              </span>
              <h2 className="mt-1 text-base font-semibold text-[var(--fg)]">Excluir conta</h2>
              <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                Remove permanentemente seu usuário de autenticação e limpa os dados locais do
                navegador. Essa ação não pode ser desfeita.
              </p>
            </div>

            <div>
              <label
                htmlFor="confirmar-exclusao"
                className="mb-1 block font-mono text-xs text-[var(--fg-muted)]"
              >
                Digite <strong className="text-rose-400">EXCLUIR</strong> para confirmar
              </label>
              <input
                id="confirmar-exclusao"
                type="text"
                value={confirmDeleteText}
                onChange={(e) => setConfirmDeleteText(e.target.value)}
                placeholder="EXCLUIR"
                className="min-h-[42px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 font-mono text-sm text-[var(--fg)] outline-none focus:border-rose-500"
              />
            </div>

            {deleteFeedback && (
              <p
                role="alert"
                className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-400"
              >
                {deleteFeedback}
              </p>
            )}

            <button
              type="submit"
              disabled={deleteLoading}
              className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-rose-500/50 bg-rose-500/15 px-4 py-2 text-sm font-semibold text-rose-400 hover:bg-rose-500/25 disabled:opacity-60 cursor-pointer"
            >
              {deleteLoading ? 'Excluindo...' : 'Excluir conta permanentemente'}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}

export default DashboardClient