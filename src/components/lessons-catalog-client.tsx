'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { LESSONS, type Lesson } from '@/lib/lessons'

interface ModuleGroup {
  moduleName: string
  moduleSlug: string
  index: number
  lessons: Array<{
    lesson: Lesson
    globalNumber: number
  }>
}

function slugifyModule(value: string): string {
  return (
    value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'modulo'
  )
}

export function LessonsCatalogClient() {
  const moduleGroups = useMemo<ModuleGroup[]>(() => {
    const map = new Map<string, ModuleGroup>()

    LESSONS.forEach((lesson, idx) => {
      const moduleName = lesson.module || 'Módulo Principal'
      const existing = map.get(moduleName)

      if (existing) {
        existing.lessons.push({ lesson, globalNumber: idx + 1 })
      } else {
        map.set(moduleName, {
          moduleName,
          moduleSlug: slugifyModule(moduleName),
          index: map.size + 1,
          lessons: [{ lesson, globalNumber: idx + 1 }],
        })
      }
    })

    return Array.from(map.values())
  }, [])

  const [openModules, setOpenModules] = useState<Record<string, boolean>>({})

  function toggleModule(slug: string) {
    setOpenModules((prev) => ({
      ...prev,
      [slug]: !(prev[slug] ?? false),
    }))
  }

  if (moduleGroups.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-sm text-[var(--fg-muted)] shadow-xs">
        Nenhuma aula disponível no momento.
      </div>
    )
  }

  return (
    <div className="space-y-3.5">
      {moduleGroups.map((group) => {
        const isOpen = Boolean(openModules[group.moduleSlug])

        return (
          <section
            key={group.moduleSlug}
            id={group.moduleSlug}
            style={{
              borderColor: isOpen
                ? 'color-mix(in srgb, var(--accent) 45%, var(--border))'
                : undefined,
            }}
            className="scroll-mt-24 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-xs"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggleModule(group.moduleSlug)}
              className={`group relative flex min-h-[60px] w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] cursor-pointer ${
                isOpen
                  ? 'bg-[var(--bg-subtle)]/75'
                  : 'bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)]/45'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-1 ${
                  isOpen
                    ? 'bg-[var(--accent)]'
                    : 'bg-transparent group-hover:bg-[var(--accent)]/40'
                }`}
              />

              <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold ${
                    isOpen
                      ? 'border-[var(--accent)]/50 bg-[var(--accent)]/15 text-[var(--accent)]'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] group-hover:border-[var(--accent)]/35 group-hover:text-[var(--accent)]'
                  }`}
                >
                  {String(group.index).padStart(2, '0')}
                </span>

                <h2 className="text-sm font-semibold tracking-tight text-[var(--fg)] sm:text-base">
                  {group.moduleName}
                </h2>
              </div>

              <span
                aria-hidden="true"
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold ${
                  isOpen
                    ? 'border-[var(--accent)]/45 bg-[var(--accent)]/15 text-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] group-hover:text-[var(--fg)]'
                }`}
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>

            <div
              className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-200 ease-out ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <ol className="divide-y divide-[var(--border)]/75 border-t border-[var(--border)] bg-[var(--bg)]/55">
                  {group.lessons.map(({ lesson, globalNumber }) => (
                    <li
                      key={lesson.id}
                      className="group/item flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 hover:bg-[var(--bg-subtle)]/40"
                    >
                      <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] font-mono text-xs font-medium text-[var(--fg-muted)] group-hover/item:border-[var(--accent)]/50 group-hover/item:text-[var(--accent)]">
                          {String(globalNumber).padStart(2, '0')}
                        </span>

                        <h3 className="text-sm font-medium leading-snug text-[var(--fg)] group-hover/item:text-[var(--accent)] sm:text-[15px]">
                          {lesson.title}
                        </h3>
                      </div>

                      <Link
                        href={`/aulas/${lesson.slug}`}
                        className="inline-flex min-h-[36px] w-full shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-semibold text-[var(--fg)] motion-safe:transition-transform motion-safe:duration-150 motion-safe:hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:w-auto"
                      >
                        <span>Estudar</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}