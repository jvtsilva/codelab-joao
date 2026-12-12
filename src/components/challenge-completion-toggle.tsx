'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'

const CHALLENGES_STORAGE_KEY = 'codelab_joao_desafios_concluidos_v1'
const PROGRESS_UPDATED_EVENT = 'codelab-progress-updated'
const EMPTY_SLUGS: string[] = []

interface ChallengeCompletionToggleProps {
  challengeSlug: string
  onToggle?: (completed: boolean) => void
}

let cachedRawSlugs: string | null = null
let cachedParsedSlugs: string[] = EMPTY_SLUGS

function invalidateCompletedChallengesCache() {
  cachedRawSlugs = null
}

export function readLocalCompletedChallenges(): string[] {
  if (typeof window === 'undefined') return EMPTY_SLUGS
  try {
    const raw = window.localStorage.getItem(CHALLENGES_STORAGE_KEY)
    if (raw === cachedRawSlugs) {
      return cachedParsedSlugs
    }
    cachedRawSlugs = raw
    if (!raw) {
      cachedParsedSlugs = EMPTY_SLUGS
      return cachedParsedSlugs
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      cachedParsedSlugs = EMPTY_SLUGS
      return cachedParsedSlugs
    }
    cachedParsedSlugs = Array.from(
      new Set(parsed.filter((item): item is string => typeof item === 'string'))
    )
    return cachedParsedSlugs
  } catch {
    cachedParsedSlugs = EMPTY_SLUGS
    return cachedParsedSlugs
  }
}

function subscribeCompletedChallenges(onStoreChange: () => void) {
  if (typeof window === 'undefined') {
    return () => {}
  }

  function handleStorage(event: StorageEvent) {
    if (event.key === CHALLENGES_STORAGE_KEY || event.key === null) {
      invalidateCompletedChallengesCache()
      onStoreChange()
    }
  }

  function handleProgressUpdated() {
    invalidateCompletedChallengesCache()
    onStoreChange()
  }

  window.addEventListener('storage', handleStorage)
  window.addEventListener(PROGRESS_UPDATED_EVENT, handleProgressUpdated)

  return () => {
    window.removeEventListener('storage', handleStorage)
    window.removeEventListener(PROGRESS_UPDATED_EVENT, handleProgressUpdated)
  }
}

function getServerCompletedChallenges(): string[] {
  return EMPTY_SLUGS
}

export function writeLocalCompletedChallenges(slugs: string[]): void {
  if (typeof window === 'undefined') return
  try {
    const normalized = Array.from(new Set(slugs))
    const serialized = JSON.stringify(normalized)
    window.localStorage.setItem(CHALLENGES_STORAGE_KEY, serialized)
    cachedRawSlugs = serialized
    cachedParsedSlugs = normalized
    window.dispatchEvent(new Event(PROGRESS_UPDATED_EVENT))
  } catch {
    // Ignora erro de acesso ao localStorage
  }
}

export async function persistChallengeCompletionToDb(
  slug: string,
  completed: boolean,
  knownUser?: User | null
): Promise<{ ok: boolean; unauthenticated: boolean }> {
  try {
    const supabase = createClient()
    let activeUser = knownUser ?? null

    if (!activeUser) {
      const {
        data: { session },
      } = await supabase.auth.getSession()
      activeUser = session?.user ?? null
    }

    if (!activeUser) {
      return { ok: false, unauthenticated: true }
    }

    if (completed) {
      const { error } = await supabase.from('challenge_progress').upsert(
        {
          user_id: activeUser.id,
          challenge_slug: slug,
          completed_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,challenge_slug' }
      )
      return { ok: !error, unauthenticated: false }
    }

    const { error } = await supabase
      .from('challenge_progress')
      .delete()
      .eq('user_id', activeUser.id)
      .eq('challenge_slug', slug)

    return { ok: !error, unauthenticated: false }
  } catch {
    return { ok: false, unauthenticated: false }
  }
}

export function ChallengeCompletionToggle({
  challengeSlug,
  onToggle,
}: ChallengeCompletionToggleProps) {
  const [user, setUser] = useState<User | null>(null)
  const [savingProgress, setSavingProgress] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  const completedSlugs = useSyncExternalStore(
    subscribeCompletedChallenges,
    readLocalCompletedChallenges,
    getServerCompletedChallenges
  )

  useEffect(() => {
    let active = true

    async function loadRemoteChallenges() {
      try {
        const localSlugs = readLocalCompletedChallenges()
        const supabase = createClient()
        const {
          data: { session },
        } = await supabase.auth.getSession()

        const currentUser = session?.user ?? null
        if (!active) return
        setUser(currentUser)

        if (!currentUser) return

        const { data, error } = await supabase
          .from('challenge_progress')
          .select('challenge_slug')
          .eq('user_id', currentUser.id)

        if (!active || error || !Array.isArray(data)) return

        const remoteSlugs = data
          .map((row) => row.challenge_slug)
          .filter((slug): slug is string => typeof slug === 'string')

        const merged = Array.from(new Set([...localSlugs, ...remoteSlugs]))
        writeLocalCompletedChallenges(merged)
      } catch {
        // Mantém fallback local se a consulta falhar
      }
    }

    void loadRemoteChallenges()

    return () => {
      active = false
    }
  }, [challengeSlug])

  const isCompleted = completedSlugs.includes(challengeSlug)

  async function handleToggleCompleted() {
    setStatusMessage(null)
    setSavingProgress(true)

    const nextCompleted = !isCompleted
    const updated = nextCompleted
      ? Array.from(new Set([...completedSlugs, challengeSlug]))
      : completedSlugs.filter((slug) => slug !== challengeSlug)

    writeLocalCompletedChallenges(updated)
    onToggle?.(nextCompleted)

    try {
      let activeUser = user
      if (!activeUser) {
        const supabase = createClient()
        const {
          data: { session },
        } = await supabase.auth.getSession()
        activeUser = session?.user ?? null
        setUser(activeUser)
      }

      const result = await persistChallengeCompletionToDb(
        challengeSlug,
        nextCompleted,
        activeUser
      )

      if (result.unauthenticated) {
        setStatusMessage(
          nextCompleted
            ? 'Salvo neste dispositivo. Entre na sua conta para sincronizar na nuvem.'
            : 'Removido deste dispositivo.'
        )
        return
      }

      if (!result.ok) {
        setStatusMessage(
          nextCompleted
            ? 'Salvo localmente; não foi possível sincronizar com o banco agora.'
            : 'Removido localmente; não foi possível atualizar no banco agora.'
        )
        return
      }

      setStatusMessage(
        nextCompleted
          ? 'Desafio marcado como concluído.'
          : 'Marcação de desafio concluído removida.'
      )
    } catch {
      setStatusMessage('Estado atualizado localmente.')
    } finally {
      setSavingProgress(false)
    }
  }

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <button
        type="button"
        onClick={handleToggleCompleted}
        disabled={savingProgress}
        aria-pressed={isCompleted}
        className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-60 cursor-pointer ${
          isCompleted
            ? 'border-[var(--success)]/45 bg-[var(--success)]/12 text-[var(--success)] hover:bg-[var(--success)]/20'
            : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
        }`}
      >
        <span aria-hidden="true">{isCompleted ? '✓' : '○'}</span>
        <span>
          {savingProgress
            ? 'Salvando...'
            : isCompleted
              ? 'Desafio concluído'
              : 'Marcar como concluído'}
        </span>
      </button>

      {statusMessage && (
        <span role="status" className="text-xs text-[var(--fg-muted)]">
          {statusMessage}
        </span>
      )}
    </div>
  )
}
