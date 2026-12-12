'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'
import { LESSONS } from '@/lib/lessons'
import { JS_CHALLENGES } from '@/data/challenges'

const LESSONS_STORAGE_KEY = 'codelab_joao_aulas_concluidas_v1'
const CHALLENGES_STORAGE_KEY = 'codelab_joao_desafios_concluidos_v1'
const PROGRESS_UPDATED_EVENT = 'codelab-progress-updated'
const EMPTY_IDS: string[] = []

let cachedLessonsRaw: string | null = null
let cachedLessonsParsed: string[] = EMPTY_IDS

let cachedChallengesRaw: string | null = null
let cachedChallengesParsed: string[] = EMPTY_IDS

function invalidateLocalProgressCache(storageKey?: string) {
  if (!storageKey || storageKey === LESSONS_STORAGE_KEY) {
    cachedLessonsRaw = null
  }
  if (!storageKey || storageKey === CHALLENGES_STORAGE_KEY) {
    cachedChallengesRaw = null
  }
}

function readLocalIdList(storageKey: string): string[] {
  if (typeof window === 'undefined') return EMPTY_IDS
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (storageKey === LESSONS_STORAGE_KEY && raw === cachedLessonsRaw) {
      return cachedLessonsParsed
    }
    if (storageKey === CHALLENGES_STORAGE_KEY && raw === cachedChallengesRaw) {
      return cachedChallengesParsed
    }

    if (!raw) {
      if (storageKey === LESSONS_STORAGE_KEY) {
        cachedLessonsRaw = raw
        cachedLessonsParsed = EMPTY_IDS
      } else if (storageKey === CHALLENGES_STORAGE_KEY) {
        cachedChallengesRaw = raw
        cachedChallengesParsed = EMPTY_IDS
      }
      return EMPTY_IDS
    }

    const parsed = JSON.parse(raw)
    const list = Array.isArray(parsed)
      ? Array.from(new Set(parsed.filter((item): item is string => typeof item === 'string')))
      : EMPTY_IDS

    if (storageKey === LESSONS_STORAGE_KEY) {
      cachedLessonsRaw = raw
      cachedLessonsParsed = list
    } else if (storageKey === CHALLENGES_STORAGE_KEY) {
      cachedChallengesRaw = raw
      cachedChallengesParsed = list
    }

    return list
  } catch {
    return EMPTY_IDS
  }
}

function readLocalLessonsSnapshot(): string[] {
  return readLocalIdList(LESSONS_STORAGE_KEY)
}

function readLocalChallengesSnapshot(): string[] {
  return readLocalIdList(CHALLENGES_STORAGE_KEY)
}

function getServerIdListSnapshot(): string[] {
  return EMPTY_IDS
}

function subscribeProgressStorage(onStoreChange: () => void) {
  if (typeof window === 'undefined') {
    return () => {}
  }

  function handleFocusOrVisibility() {
    if (document.visibilityState === 'visible') {
      invalidateLocalProgressCache()
      onStoreChange()
    }
  }

  function handleStorage(event: StorageEvent) {
    if (
      event.key === LESSONS_STORAGE_KEY ||
      event.key === CHALLENGES_STORAGE_KEY ||
      event.key === null
    ) {
      invalidateLocalProgressCache(event.key ?? undefined)
      onStoreChange()
    }
  }

  function handleProgressUpdated() {
    invalidateLocalProgressCache()
    onStoreChange()
  }

  window.addEventListener('focus', handleFocusOrVisibility)
  window.addEventListener(PROGRESS_UPDATED_EVENT, handleProgressUpdated)
  document.addEventListener('visibilitychange', handleFocusOrVisibility)
  window.addEventListener('storage', handleStorage)

  return () => {
    window.removeEventListener('focus', handleFocusOrVisibility)
    window.removeEventListener(PROGRESS_UPDATED_EVENT, handleProgressUpdated)
    document.removeEventListener('visibilitychange', handleFocusOrVisibility)
    window.removeEventListener('storage', handleStorage)
  }
}

function writeLocalIdList(storageKey: string, ids: string[]): void {
  if (typeof window === 'undefined') return
  try {
    const normalized = Array.from(new Set(ids))
    const serialized = JSON.stringify(normalized)
    window.localStorage.setItem(storageKey, serialized)
    if (storageKey === LESSONS_STORAGE_KEY) {
      cachedLessonsRaw = serialized
      cachedLessonsParsed = normalized
    } else if (storageKey === CHALLENGES_STORAGE_KEY) {
      cachedChallengesRaw = serialized
      cachedChallengesParsed = normalized
    }
    window.dispatchEvent(new Event(PROGRESS_UPDATED_EVENT))
  } catch {
    // Ignora erro de acesso ao localStorage
  }
}

function writeLocalCompletedLessons(lessonIds: string[]): void {
  writeLocalIdList(LESSONS_STORAGE_KEY, lessonIds)
}

function writeLocalCompletedChallenges(challengeSlugs: string[]): void {
  writeLocalIdList(CHALLENGES_STORAGE_KEY, challengeSlugs)
}

export function DashboardClient({ initialUser = null }: { initialUser?: User | null }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const statusParam = searchParams.get('status')

  const spotlightRef = useRef<HTMLDivElement | null>(null)
  const [user, setUser] = useState<User | null>(initialUser)
  const [checkedAuth, setCheckedAuth] = useState(Boolean(initialUser))

  const completedLessonIds = useSyncExternalStore(
    subscribeProgressStorage,
    readLocalLessonsSnapshot,
    getServerIdListSnapshot
  )
  const completedChallengeIds = useSyncExternalStore(
    subscribeProgressStorage,
    readLocalChallengesSnapshot,
    getServerIdListSnapshot
  )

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

  const refreshLocalProgress = useCallback(() => {
    invalidateLocalProgressCache()
    window.dispatchEvent(new Event(PROGRESS_UPDATED_EVENT))
  }, [])

  useEffect(() => {
    let active = true
    const localLessonIds = readLocalIdList(LESSONS_STORAGE_KEY)
    const localChallengeIds = readLocalIdList(CHALLENGES_STORAGE_KEY)

    async function syncUserAndProgress() {
      try {
        const supabase = createClient()
        const {
          data: { session },
        } = await supabase.auth.getSession()

        if (!active) return

        let resolvedUser: User | null = session?.user ?? null

        if (resolvedUser) {
          setUser((prev) => prev ?? resolvedUser)
          setCheckedAuth(true)
        } else {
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

          resolvedUser = currentUser
          setUser(currentUser)
          setCheckedAuth(true)
        }

        if (!resolvedUser) return

        const [{ data: lessonsData, error: lessonsError }, { data: challengesData, error: challengesError }] =
          await Promise.all([
            supabase.from('user_progress').select('lesson_id').eq('user_id', resolvedUser.id),
            supabase
              .from('challenge_progress')
              .select('challenge_slug')
              .eq('user_id', resolvedUser.id),
          ])

        if (!active) return

        if (!lessonsError && Array.isArray(lessonsData)) {
          const remoteLessonIds = lessonsData
            .map((row) => row.lesson_id)
            .filter((id): id is string => typeof id === 'string')

          const mergedLessons = Array.from(new Set([...localLessonIds, ...remoteLessonIds]))
          writeLocalCompletedLessons(mergedLessons)
        }

        if (!challengesError && Array.isArray(challengesData)) {
          const remoteChallengeSlugs = challengesData
            .map((row) => row.challenge_slug)
            .filter((slug): slug is string => typeof slug === 'string')

          const mergedChallenges = Array.from(
            new Set([...localChallengeIds, ...remoteChallengeSlugs])
          )
          writeLocalCompletedChallenges(mergedChallenges)
        }
      } catch {
        if (active) {
          setCheckedAuth(true)
          if (!initialUser) {
            router.replace('/login?next=%2Fdashboard')
          }
        }
      }
    }

    function handleFocusOrVisibility() {
      if (document.visibilityState === 'visible') {
        refreshLocalProgress()
      }
    }

    function handleStorage(event: StorageEvent) {
      if (
        event.key === LESSONS_STORAGE_KEY ||
        event.key === CHALLENGES_STORAGE_KEY ||
        event.key === null
      ) {
        refreshLocalProgress()
      }
    }

    void syncUserAndProgress()
    window.addEventListener('focus', refreshLocalProgress)
    window.addEventListener(PROGRESS_UPDATED_EVENT, refreshLocalProgress)
    document.addEventListener('visibilitychange', handleFocusOrVisibility)
    window.addEventListener('storage', handleStorage)

    return () => {
      active = false
      window.removeEventListener('focus', refreshLocalProgress)
      window.removeEventListener(PROGRESS_UPDATED_EVENT, refreshLocalProgress)
      document.removeEventListener('visibilitychange', handleFocusOrVisibility)
      window.removeEventListener('storage', handleStorage)
    }
  }, [initialUser, refreshLocalProgress, router])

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
        invalidateLocalProgressCache()
        cachedLessonsParsed = EMPTY_IDS
        cachedChallengesParsed = EMPTY_IDS
        window.dispatchEvent(new Event(PROGRESS_UPDATED_EVENT))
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

  const completedLessonsSet = new Set(completedLessonIds)
  const completedLessonsCount = LESSONS.filter(
    (item) => completedLessonsSet.has(item.id) || completedLessonsSet.has(item.slug)
  ).length
  const totalLessonsCount = LESSONS.length
  const lessonsPercent =
    totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0
  const nextPendingLesson =
    LESSONS.find(
      (item) => !completedLessonsSet.has(item.id) && !completedLessonsSet.has(item.slug)
    ) ??
    LESSONS[0] ??
    null

  const completedChallengesSet = new Set(completedChallengeIds)
  const completedChallengesCount = JS_CHALLENGES.filter((item) =>
    completedChallengesSet.has(item.slug)
  ).length
  const totalChallengesCount = JS_CHALLENGES.length
  const challengesPercent =
    totalChallengesCount > 0
      ? Math.round((completedChallengesCount / totalChallengesCount) * 100)
      : 0

  return (
    <div onMouseMove={handleMouseMove} className="relative min-w-0 overflow-x-clip">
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

      <section className="relative z-10 mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        {statusParam === 'bem-vindo' && (
          <div
            role="status"
            className="rounded-2xl border border-[var(--success)]/40 bg-[var(--success)]/10 px-4 py-3 text-sm text-[var(--success)]"
          >
            Login realizado com sucesso! Seu ambiente está pronto.
          </div>
        )}

        {/* Cabeçalho do aluno */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-7 shadow-xs">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-4">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 shrink-0 rounded-full border border-[var(--accent)]/40 object-cover shadow-xs"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/15 font-mono text-base font-bold text-[var(--accent)]">
                  {displayName.slice(0, 2).toUpperCase()}
                </div>
              )}

              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  Área do Aluno
                </span>
                <h1 className="mt-2 truncate text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
                  Olá, {displayName}
                </h1>
                {user.email && (
                  <p className="truncate font-mono text-xs text-[var(--fg-muted)] sm:text-sm">
                    {user.email}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {nextPendingLesson && (
                <Link
                  href={`/aulas/${nextPendingLesson.slug}`}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  {completedLessonsCount > 0 ? 'Continuar aula' : 'Começar aula'}
                </Link>
              )}
              <Link
                href="/aulas"
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Ver aulas ({totalLessonsCount})
              </Link>
              <Link
                href="/desafios"
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Desafios ({totalChallengesCount})
              </Link>
            </div>
          </div>

          {/* Progresso de aulas e desafios */}
          <div className="mt-6 grid gap-5 border-t border-[var(--border)] pt-5 md:grid-cols-2">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-medium text-[var(--fg)]">
                  Aulas concluídas:{' '}
                  <strong className="font-mono text-[var(--accent)]">
                    {completedLessonsCount} / {totalLessonsCount}
                  </strong>
                </span>
                <span className="font-mono text-[var(--fg-muted)]">{lessonsPercent}%</span>
              </div>

              <div
                role="progressbar"
                aria-valuenow={lessonsPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progresso de aulas concluídas"
                className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full border border-[var(--border)] bg-[var(--bg)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--accent)] motion-safe:transition-[width] motion-safe:duration-200"
                  style={{ width: `${lessonsPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-medium text-[var(--fg)]">
                  Desafios concluídos:{' '}
                  <strong className="font-mono text-[var(--accent)]">
                    {completedChallengesCount} / {totalChallengesCount}
                  </strong>
                </span>
                <span className="font-mono text-[var(--fg-muted)]">{challengesPercent}%</span>
              </div>

              <div
                role="progressbar"
                aria-valuenow={challengesPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progresso de desafios concluídos"
                className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full border border-[var(--border)] bg-[var(--bg)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--accent)] motion-safe:transition-[width] motion-safe:duration-200"
                  style={{ width: `${challengesPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Segurança & Conta: Trocar senha e Excluir conta */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Trocar senha */}
          <form
            onSubmit={handlePasswordChange}
            className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6 shadow-xs"
          >
            <div className="space-y-1">
              <h2 className="text-base font-semibold tracking-tight text-[var(--fg)] sm:text-lg">
                Trocar senha
              </h2>
              <p className="text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                Defina ou atualize a senha da sua conta (mínimo de 8 caracteres).
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label
                  htmlFor="nova-senha"
                  className="mb-1.5 block text-xs font-medium text-[var(--fg-muted)]"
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
                  className="min-h-[42px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--fg)] focus-visible:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                />
              </div>

              <div>
                <label
                  htmlFor="confirmar-senha"
                  className="mb-1.5 block text-xs font-medium text-[var(--fg-muted)]"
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
                  className="min-h-[42px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--fg)] focus-visible:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                />
              </div>
            </div>

            {passwordFeedback && (
              <p
                role="status"
                className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                  passwordFeedback.type === 'success'
                    ? 'border-[var(--success)]/40 bg-[var(--success)]/10 text-[var(--success)]'
                    : 'border-rose-500/40 bg-rose-500/10 text-rose-400'
                }`}
              >
                {passwordFeedback.text}
              </p>
            )}

            <button
              type="submit"
              disabled={passwordLoading}
              className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-60 cursor-pointer"
            >
              {passwordLoading ? 'Salvando...' : 'Atualizar senha'}
            </button>
          </form>

          {/* Excluir conta */}
          <form
            onSubmit={handleDeleteAccount}
            className="space-y-4 rounded-2xl border border-rose-500/35 bg-[var(--bg-elevated)] p-5 sm:p-6 shadow-xs"
          >
            <div className="space-y-1">
              <h2 className="text-base font-semibold tracking-tight text-[var(--fg)] sm:text-lg">
                Excluir conta
              </h2>
              <p className="text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                Remove permanentemente seu usuário de autenticação e limpa os dados locais do
                navegador. Essa ação não pode ser desfeita.
              </p>
            </div>

            <div>
              <label
                htmlFor="confirmar-exclusao"
                className="mb-1.5 block text-xs font-medium text-[var(--fg-muted)]"
              >
                Digite <strong className="font-mono text-rose-400">EXCLUIR</strong> para confirmar
              </label>
              <input
                id="confirmar-exclusao"
                type="text"
                value={confirmDeleteText}
                onChange={(e) => setConfirmDeleteText(e.target.value)}
                placeholder="EXCLUIR"
                className="min-h-[42px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 font-mono text-sm text-[var(--fg)] focus-visible:border-rose-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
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
              className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-rose-500/50 bg-rose-500/15 px-4 py-2 text-sm font-semibold text-rose-400 hover:bg-rose-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 disabled:opacity-60 cursor-pointer"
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
