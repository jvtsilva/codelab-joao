'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LESSONS, type Lesson } from '@/lib/lessons'

interface LessonsCatalogClientProps {
  lessons?: Lesson[]
}

export function LessonsCatalogClient({ lessons = LESSONS }: LessonsCatalogClientProps) {
  const modules = Array.from(new Set(lessons.map((lesson) => lesson.module)))
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({})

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
              <span className="font-mono text-xs text-[var(--fg-muted)]">
                {isOpen ? '−' : '+'} ({moduleLessons.length})
              </span>
            </button>

            {isOpen && (
              <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                {moduleLessons.map((lesson) => (
                  <Link
                    key={lesson.id}
                    href={`/aulas/${lesson.slug}`}
                    className="block px-4 py-3.5 transition-colors hover:bg-[var(--bg-elevated)]/50 sm:px-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[var(--fg)] sm:text-base">
                        {lesson.title}
                      </span>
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
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
