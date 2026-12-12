'use client'

import { useMemo, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { LESSONS, type Lesson } from '@/lib/lessons'

const LESSONS_STORAGE_KEY = 'codelab_joao_aulas_concluidas_v1'
const PROGRESS_UPDATED_EVENT = 'codelab-progress-updated'
const EMPTY_IDS: string[] = []

let cachedLessonsRaw: string | null = null
let cachedLessonsParsed: string[] = EMPTY_IDS

interface LessonsCatalogClientProps {
  lessons?: Lesson[]
}

function readLocalCompletedLessons(): string[] {
  if (typeof window === 'undefined') return EMPTY_IDS
  try {
    const raw = window.localStorage.getItem(LESSONS_STORAGE_KEY)
    if (raw === cachedLessonsRaw) {
      return cachedLessonsParsed
    }
    cachedLessonsRaw = raw
    if (!raw) {
      cachedLessonsParsed = EMPTY_IDS
      return cachedLessonsParsed
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      cachedLessonsParsed = EMPTY_IDS
      return cachedLessonsParsed
    }
    cachedLessonsParsed = Array.from(
      new Set(parsed.filter((item): item is string => typeof item === 'string'))
    )
    return cachedLessonsParsed
  } catch {
    cachedLessonsParsed = EMPTY_IDS
    return cachedLessonsParsed
  }
}

function subscribeCompletedLessons(onStoreChange: () => void) {
  if (typeof window === 'undefined') {
    return () => {}
  }

  function handleStorage(event: StorageEvent) {
    if (event.key === LESSONS_STORAGE_KEY || event.key === null) {
      cachedLessonsRaw = null
      onStoreChange()
    }
  }

  function handleProgressUpdated() {
    cachedLessonsRaw = null
    onStoreChange()
  }

  window.addEventListener('storage', handleStorage)
  window.addEventListener(PROGRESS_UPDATED_EVENT, handleProgressUpdated)

  return () => {
    window.removeEventListener('storage', handleStorage)
    window.removeEventListener(PROGRESS_UPDATED_EVENT, handleProgressUpdated)
  }
}

function getServerCompletedLessons(): string[] {
  return EMPTY_IDS
}

export function LessonsCatalogClient({ lessons = LESSONS }: LessonsCatalogClientProps) {
  const modules = useMemo(
    () => Array.from(new Set(lessons.map((lesson) => lesson.module))),
    [lessons]
  )

  const [openModules, setOpenModules] = useState<Record<string, boolean>>(() =>
    modules[0] ? { [modules[0]]: true } : {}
  )

  const completedIds = useSyncExternalStore(
    subscribeCompletedLessons,
    readLocalCompletedLessons,
    getServerCompletedLessons
  )

  const completedSet = useMemo(() => new Set(completedIds), [completedIds])

  function toggleModule(moduleName: string) {
    setOpenModules((prev) => ({
      ...prev,
      [moduleName]: !prev[moduleName],
    }))
  }

  return (
    <div className="space-y-4">
      {modules.map((moduleName) => {
        const isOpen = Boolean(openModules[moduleName])
        const moduleLessons = lessons.filter((lesson) => lesson.module === moduleName)
        const moduleCompletedCount = moduleLessons.filter(
          (lesson) => completedSet.has(lesson.id) || completedSet.has(lesson.slug)
        ).length

        return (
          <div
            key={moduleName}
            className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60"
          >
            <button
              type="button"
              onClick={() => toggleModule(moduleName)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left font-semibold text-[var(--fg)] hover:bg-[var(--bg-elevated)]/60 sm:px-5"
            >
              <span>{moduleName}</span>
              <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-[var(--fg-muted)]">
                <span className="text-[var(--success)]">
                  {moduleCompletedCount}/{moduleLessons.length} concluídas
                </span>
                <span>{isOpen ? '−' : '+'}</span>
              </span>
            </button>

            {isOpen && (
              <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                {moduleLessons.map((lesson) => {
                  const done =
                    completedSet.has(lesson.id) || completedSet.has(lesson.slug)

                  return (
                    <Link
                      key={lesson.id}
                      href={`/aulas/${lesson.slug}`}
                      className={`block px-4 py-3.5 transition-colors hover:bg-[var(--bg-elevated)]/50 sm:px-5 ${
                        done ? 'bg-[var(--success)]/[0.04]' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-[var(--fg)] sm:text-base">
                            {lesson.title}
                          </span>
                          {done && (
                            <span className="inline-flex items-center gap-1 rounded-md border border-[var(--success)]/40 bg-[var(--success)]/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--success)]">
                              <span aria-hidden="true">✓</span>
                              <span>Concluída</span>
                            </span>
                          )}
                        </div>
                        {lesson.duration && (
                          <span className="font-mono text-xs text-[var(--fg-muted)]">
                            {lesson.duration}
                          </span>
                        )}
                      </div>
                      {lesson.summary && (
                        <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)] sm:text-sm">
                          {lesson.summary}
                        </p>
                      )}
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
