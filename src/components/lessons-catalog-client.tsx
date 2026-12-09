'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { LESSONS, type Lesson } from '@/lib/lessons'

const LESSONS_STORAGE_KEY = 'codelab_joao_aulas_concluidas_v1'

interface ModuleGroup {
  number: string
  moduleName: string
  lessons: Lesson[]
}

function readLocalCompletedLessons(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(LESSONS_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is string => typeof item === 'string')
  } catch {
    return []
  }
}

function writeLocalCompletedLessons(lessonIds: string[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(LESSONS_STORAGE_KEY, JSON.stringify(Array.from(new Set(lessonIds))))
  } catch {
    // Ignora erro de acesso ao localStorage
  }
}

function groupLessonsByModule(lessons: Lesson[]): ModuleGroup[] {
  const map = new Map<string, Lesson[]>()

  for (const lesson of lessons) {
    const current = map.get(lesson.module) ?? []
    current.push(lesson)
    map.set(lesson.module, current)
  }

  return Array.from(map.entries()).map(([moduleName, moduleLessons], index) => {
    const match = moduleName.match(/M[óo]dulo\s+(\d+)/i)
    const numStr = match ? match[1].padStart(2, '0') : String(index + 1).padStart(2, '0')

    return {
      number: numStr,
      moduleName,
      lessons: moduleLessons,
    }
  })
}

export function LessonsCatalogClient() {
  const modules = useMemo(() => groupLessonsByModule(LESSONS), [])
  const [completedIds, setCompletedIds] = useState<string[]>([])
  const [isHydrated, setIsHydrated] = useState(false)
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({})

  useEffect(() => {
    let active = true
    const localIds = readLocalCompletedLessons()
    setCompletedIds(localIds)
    setIsHydrated(true)

    async function syncProgress() {
      try {
        const supabase = createClient()
        const {
          data: { session },
        } = await supabase.auth.getSession()

        const currentUser = session?.user ?? null
        if (!active || !currentUser) return

        const { data, error } = await supabase
          .from('user_progress')
          .select('lesson_id')
          .eq('user_id', currentUser.id)

        if (!active || error || !Array.isArray(data)) return

        const remoteIds = data
          .map((row) => row.lesson_id)
          .filter((id): id is string => typeof id === 'string')

        const merged = Array.from(new Set([...localIds, ...remoteIds]))
        setCompletedIds(merged)
        writeLocalCompletedLessons(merged)
      } catch {
        // Mantém fallback local
      }
    }

    void syncProgress()

    return () => {
      active = false
    }
  }, [])

  const completedSet = useMemo(() => new Set(completedIds), [completedIds])

  function isLessonCompleted(lesson: Lesson): boolean {
    if (!isHydrated) return false
    return completedSet.has(lesson.id) || completedSet.has(lesson.slug)
  }

  function isModuleOpen(moduleName: string): boolean {
    return Boolean(openModules[moduleName])
  }

  function toggleModule(moduleName: string) {
    setOpenModules((prev) => ({
      ...prev,
      [moduleName]: !prev[moduleName],
    }))
  }

  return (
    <div
      className={`grid gap-5 ${modules.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'} ${
        isHydrated ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {modules.map((mod) => {
        const completedCount = mod.lessons.filter(isLessonCompleted).length
        const totalCount = mod.lessons.length
        const isModuleCompleted = totalCount > 0 && completedCount === totalCount
        const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
        const isOpen = isModuleOpen(mod.moduleName)

        return (
          <section
            key={mod.moduleName}
            style={
              isModuleCompleted
                ? {
                    backgroundColor: 'rgba(34, 197, 94, 0.12)',
                    borderColor: 'rgba(34, 197, 94, 0.65)',
                  }
                : undefined
            }
            className={`flex flex-col rounded-2xl border p-5 shadow-xs ${
              isModuleCompleted ? '' : 'border-[var(--border)] bg-[var(--bg-elevated)]'
            }`}
          >
            <div className="space-y-4">
              {/* Cabeçalho clicável do módulo */}
              <button
                type="button"
                onClick={() => toggleModule(mod.moduleName)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <div className="flex items-center gap-3">
                  <span
                    style={
                      isModuleCompleted
                        ? {
                            backgroundColor: 'rgba(34, 197, 94, 0.22)',
                            borderColor: 'rgba(34, 197, 94, 0.7)',
                            color: '#16a34a',
                          }
                        : undefined
                    }
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold ${
                      isModuleCompleted
                        ? ''
                        : 'border-[var(--border)] bg-[var(--bg)]/70 text-[var(--fg-muted)]'
                    }`}
                  >
                    {isModuleCompleted ? '✓' : mod.number}
                  </span>

                  <div>
                    <h2
                      style={isModuleCompleted ? { color: '#15803d' } : undefined}
                      className="text-base font-bold leading-snug text-[var(--fg)]"
                    >
                      {mod.moduleName}
                    </h2>
                    <p className="font-mono text-xs text-[var(--fg-muted)]">
                      {completedCount} de {totalCount} aulas ({percent}%)
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 pt-1">
                  {isModuleCompleted && (
                    <span
                      style={{
                        backgroundColor: 'rgba(34, 197, 94, 0.2)',
                        borderColor: 'rgba(34, 197, 94, 0.65)',
                        color: '#15803d',
                      }}
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold"
                    >
                      ✓ Módulo concluído
                    </span>
                  )}

                  <span
                    aria-hidden="true"
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)]/60 text-xs text-[var(--fg-muted)] transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    ▾
                  </span>
                </div>
              </button>

              {/* Barra de progresso do módulo */}
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${percent}%`,
                    backgroundColor: isModuleCompleted ? '#22c55e' : 'var(--accent)',
                  }}
                />
              </div>

              {/* Lista de aulas do módulo */}
              {isOpen && (
                <ul className="space-y-2 pt-1">
                  {mod.lessons.map((lesson) => {
                    const completed = isLessonCompleted(lesson)

                    return (
                      <li key={lesson.id}>
                        <Link
                          href={`/aulas/${lesson.slug}`}
                          style={
                            completed
                              ? {
                                  backgroundColor: 'rgba(34, 197, 94, 0.16)',
                                  borderColor: 'rgba(34, 197, 94, 0.6)',
                                }
                              : undefined
                          }
                          className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-sm ${
                            completed
                              ? ''
                              : 'border-[var(--border)] bg-[var(--bg)]/65 hover:border-[var(--accent)]'
                          }`}
                        >
                          <span
                            style={completed ? { color: '#15803d' } : undefined}
                            className="font-medium text-[var(--fg)]"
                          >
                            {lesson.title}
                          </span>

                          {completed && (
                            <span
                              style={{ color: '#15803d' }}
                              className="shrink-0 font-mono text-xs font-semibold"
                            >
                              ✓ Concluída
                            </span>
                          )}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}
