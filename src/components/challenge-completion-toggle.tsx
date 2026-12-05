'use client'

import { useCallback, useEffect, useState } from 'react'

const CHALLENGES_STORAGE_KEY = 'codelab_joao_desafios_concluidos_v1'

interface ChallengeCompletionToggleProps {
  challengeSlug: string
  onToggle?: (completed: boolean) => void
}

export function readLocalCompletedChallenges(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(CHALLENGES_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is string => typeof item === 'string')
  } catch {
    return []
  }
}

export function writeLocalCompletedChallenges(ids: string[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(
      CHALLENGES_STORAGE_KEY,
      JSON.stringify(Array.from(new Set(ids)))
    )
  } catch {
    // Ignora erro de acesso ao localStorage
  }
}

export function ChallengeCompletionToggle({
  challengeSlug,
  onToggle,
}: ChallengeCompletionToggleProps) {
  const [completedIds, setCompletedIds] = useState<string[]>([])
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  const syncFromStorage = useCallback(() => {
    setCompletedIds(readLocalCompletedChallenges())
  }, [])

  useEffect(() => {
    syncFromStorage()
    setStatusMessage(null)

    function handleStorage(event: StorageEvent) {
      if (event.key === CHALLENGES_STORAGE_KEY || event.key === null) {
        syncFromStorage()
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener('storage', handleStorage)
    }
  }, [syncFromStorage, challengeSlug])

  const isCompleted = completedIds.includes(challengeSlug)

  function handleToggleCompleted() {
    setStatusMessage(null)
    const nextCompleted = !isCompleted

    const updated = nextCompleted
      ? Array.from(new Set([...completedIds, challengeSlug]))
      : completedIds.filter((id) => id !== challengeSlug)

    setCompletedIds(updated)
    writeLocalCompletedChallenges(updated)
    onToggle?.(nextCompleted)
    setStatusMessage(
      nextCompleted
        ? 'Desafio marcado como concluído no seu progresso.'
        : 'Marcação de desafio concluído removida.'
    )
  }

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <button
        type="button"
        onClick={handleToggleCompleted}
        aria-pressed={isCompleted}
        className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer ${
          isCompleted
            ? 'border-[var(--success)]/45 bg-[var(--success)]/12 text-[var(--success)] hover:bg-[var(--success)]/20'
            : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
        }`}
      >
        <span aria-hidden="true">{isCompleted ? '✓' : '○'}</span>
        <span>{isCompleted ? 'Desafio concluído' : 'Marcar como concluído'}</span>
      </button>

      {statusMessage && (
        <span role="status" className="text-xs text-[var(--fg-muted)]">
          {statusMessage}
        </span>
      )}
    </div>
  )
}