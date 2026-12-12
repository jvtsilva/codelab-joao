'use client'

import { useCallback, useMemo, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import type { JsChallenge } from '@/data/challenges'

const CHALLENGES_STORAGE_KEY = 'codelab_joao_desafios_concluidos_v1'
const PROGRESS_UPDATED_EVENT = 'codelab-progress-updated'
const EMPTY_SLUGS: string[] = []

type ChallengeFilter = 'all' | 'Iniciante' | 'Intermediário' | 'Concluídos'

interface ChallengesCatalogClientProps {
  challenges: readonly JsChallenge[]
}

let cachedRawSlugs: string | null = null
let cachedParsedSlugs: string[] = EMPTY_SLUGS

function invalidateCompletedChallengesCache() {
  cachedRawSlugs = null
}

function readLocalCompletedChallenges(): string[] {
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

  function handleVisibilityOrFocus() {
    if (document.visibilityState === 'visible') {
      invalidateCompletedChallengesCache()
      onStoreChange()
    }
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

  window.addEventListener('focus', handleVisibilityOrFocus)
  document.addEventListener('visibilitychange', handleVisibilityOrFocus)
  window.addEventListener('storage', handleStorage)
  window.addEventListener(PROGRESS_UPDATED_EVENT, handleProgressUpdated)

  return () => {
    window.removeEventListener('focus', handleVisibilityOrFocus)
    document.removeEventListener('visibilitychange', handleVisibilityOrFocus)
    window.removeEventListener('storage', handleStorage)
    window.removeEventListener(PROGRESS_UPDATED_EVENT, handleProgressUpdated)
  }
}

function getServerCompletedChallenges(): string[] {
  return EMPTY_SLUGS
}

export function ChallengesCatalogClient({ challenges }: ChallengesCatalogClientProps) {
  const [filter, setFilter] = useState<ChallengeFilter>('all')

  const completedSlugs = useSyncExternalStore(
    subscribeCompletedChallenges,
    readLocalCompletedChallenges,
    getServerCompletedChallenges
  )

  const handleFilterChange = useCallback((nextFilter: ChallengeFilter) => {
    setFilter(nextFilter)
  }, [])

  const completedSet = useMemo(() => new Set(completedSlugs), [completedSlugs])

  const beginnerCount = useMemo(
    () => challenges.filter((item) => item.difficulty === 'Iniciante').length,
    [challenges]
  )

  const intermediateCount = useMemo(
    () => challenges.filter((item) => item.difficulty === 'Intermediário').length,
    [challenges]
  )

  const completedCount = useMemo(
    () => challenges.filter((item) => completedSet.has(item.slug)).length,
    [challenges, completedSet]
  )

  const filteredChallenges = useMemo(() => {
    if (filter === 'all') return challenges
    if (filter === 'Concluídos') return challenges.filter((item) => completedSet.has(item.slug))
    return challenges.filter((item) => item.difficulty === filter)
  }, [challenges, filter, completedSet])

  const filterOptions: { key: ChallengeFilter; label: string; count: number }[] = [
    { key: 'all', label: 'Todos', count: challenges.length },
    { key: 'Iniciante', label: 'Iniciante', count: beginnerCount },
    { key: 'Intermediário', label: 'Intermediário', count: intermediateCount },
    { key: 'Concluídos', label: 'Concluídos', count: completedCount },
  ]

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <header className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 shadow-xs sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Prática de Lógica · JavaScript
            </span>

            <h1 className="text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
              Desafios de Lógica
            </h1>

            <p className="text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
              Exercícios curtos e objetivos para praticar lógica, variáveis, tipos de dados,
              operadores e expressões no ritmo da trilha de fundamentos.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 text-xs text-[var(--fg-muted)]">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5">
              <span>Concluídos</span>
              <strong className="font-mono font-semibold text-[var(--success)]">
                {String(completedCount).padStart(2, '0')}
              </strong>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5">
              <span>Total</span>
              <strong className="font-mono font-semibold text-[var(--fg)]">
                {String(challenges.length).padStart(2, '0')}
              </strong>
            </span>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filtrar desafios"
          className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4"
        >
          {filterOptions.map((option) => {
            const active = filter === option.key
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => handleFilterChange(option.key)}
                aria-pressed={active}
                className={`inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
                    : 'border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:border-[var(--accent)]/60 hover:text-[var(--fg)]'
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    active
                      ? 'bg-[var(--accent-fg)]/15 text-[var(--accent-fg)]'
                      : 'bg-[var(--bg-elevated)] text-[var(--fg)]'
                  }`}
                >
                  {option.count}
                </span>
              </button>
            )
          })}
        </div>
      </header>

      {filteredChallenges.length === 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-sm text-[var(--fg-muted)] shadow-xs">
          <span>Nenhum desafio encontrado para este filtro no momento.</span>
          {filter !== 'all' && (
            <button
              type="button"
              onClick={() => handleFilterChange('all')}
              className="inline-flex min-h-[34px] cursor-pointer items-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Ver todos os desafios
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredChallenges.map((challenge) => {
            const done = completedSet.has(challenge.slug)

            return (
              <Link
                key={challenge.slug}
                href={`/desafios/${challenge.slug}`}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-[var(--bg-elevated)] p-5 shadow-xs motion-safe:transition-transform motion-safe:duration-150 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  done
                    ? 'border-[var(--success)]/45 hover:border-[var(--success)]'
                    : 'border-[var(--border)] hover:border-[var(--accent)]/60'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-1 ${
                    done
                      ? 'bg-[var(--success)]'
                      : 'bg-transparent group-hover:bg-[var(--accent)]'
                  }`}
                />

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="inline-flex h-6 min-w-[1.75rem] items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-1.5 font-mono text-[11px] font-semibold text-[var(--fg-muted)] group-hover:border-[var(--accent)]/40 group-hover:text-[var(--accent)]">
                        {String(challenge.number).padStart(2, '0')}
                      </span>
                      <span className="truncate font-mono text-xs text-[var(--fg-muted)]">
                        {challenge.topic}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {done && (
                        <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--success)]/40 bg-[var(--success)]/12 px-2 py-0.5 text-[11px] font-semibold text-[var(--success)]">
                          <span aria-hidden="true">✓</span>
                          <span>Concluído</span>
                        </span>
                      )}

                      <span
                        className={`rounded-lg border px-2.5 py-0.5 text-xs font-medium ${
                          challenge.difficulty === 'Iniciante'
                            ? 'border-[var(--success)]/35 bg-[var(--success)]/10 text-[var(--success)]'
                            : 'border-[var(--accent)]/35 bg-[var(--accent)]/10 text-[var(--accent)]'
                        }`}
                      >
                        {challenge.difficulty}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)] group-hover:text-[var(--accent)]">
                    {challenge.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                    {challenge.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)]/80 pt-4 text-xs">
                  <code className="truncate rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-1 font-mono text-[11px] text-[var(--fg-muted)] group-hover:text-[var(--fg)]">
                    {challenge.functionName}()
                  </code>

                  <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--accent)] motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5">
                    <span>{done ? 'Revisar' : 'Resolver'}</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
