'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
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
  const [loadingAuth, setLoadingAuth] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)

  useEffect(() => {
    let active = true

    async function checkUser() {
      try {
        const supabase = createClient()
        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (!active) return
        setAuthenticated(Boolean(user))
      } catch {
        if (active) setAuthenticated(false)
      } finally {
        if (active) setLoadingAuth(false)
      }
    }

    void checkUser()

    return () => {
      active = false
    }
  }, [])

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

  // Começa sempre fechado ao abrir ou recarregar a página
  const [openModules, setOpenModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    for (const group of moduleGroups) {
      initial[group.moduleSlug] = false
    }
    return initial
  })

  function toggleModule(slug: string) {
    setOpenModules((prev) => ({
      ...prev,
      [slug]: !(prev[slug] ?? false),
    }))
  }

  function expandOrJumpToModule(slug: string) {
    setOpenModules((prev) => ({
      ...prev,
      [slug]: true,
    }))
  }

  const allExpanded =
    moduleGroups.length > 0 &&
    moduleGroups.every((group) => Boolean(openModules[group.moduleSlug]))

  function handleToggleAllModules() {
    const nextValue = !allExpanded
    const nextState: Record<string, boolean> = {}
    for (const group of moduleGroups) {
      nextState[group.moduleSlug] = nextValue
    }
    setOpenModules(nextState)
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Cabeçalho da trilha */}
      <header className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center">
        <div className="min-w-0 space-y-1">
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] hover:underline"
          >
            &gt;_ codelab_joão
          </Link>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--fg)]">
            Árvore de Módulos
          </h2>
          <p className="text-xs sm:text-sm text-[var(--fg-muted)]">
            Estrutura sequencial de estudos em lógica e JavaScript.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!loadingAuth && !authenticated && (
            <Link
              href="/login"
              className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Entrar
            </Link>
          )}

          {LESSONS[0] && (
            <Link
              href={`/aulas/${LESSONS[0].slug}`}
              className="inline-flex min-h-[38px] items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-fg)] shadow-md shadow-[var(--accent)]/20 transition hover:bg-[var(--accent-hover)]"
            >
              Abrir Aula 01 &rarr;
            </Link>
          )}
        </div>
      </header>

      {/* Índice rápido de módulos + controle abrir/fechar todos */}
      <div className="grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/75 p-4 sm:grid-cols-12 sm:items-center">
        <div className="flex flex-wrap items-center gap-2 sm:col-span-8">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
            módulos:
          </span>
          {moduleGroups.map((group) => (
            <a
              key={group.moduleSlug}
              href={`#${group.moduleSlug}`}
              onClick={() => expandOrJumpToModule(group.moduleSlug)}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              #{String(group.index).padStart(2, '0')} · {group.lessons.length}{' '}
              {group.lessons.length === 1 ? 'aula' : 'aulas'}
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-2.5 font-mono text-xs text-[var(--fg-muted)] sm:col-span-4 sm:justify-end sm:border-t-0 sm:pt-0">
          <span>{LESSONS.length} aulas</span>
          <span>&bull;</span>
          <button
            type="button"
            onClick={handleToggleAllModules}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            {allExpanded ? 'Fechar todos' : 'Abrir todos'}
          </button>
        </div>
      </div>

      {/* Blocos da árvore de módulos */}
      <div className="space-y-6">
        {moduleGroups.map((group) => {
          const isOpen = Boolean(openModules[group.moduleSlug])
          const codeSectionsCount = group.lessons.reduce(
            (acc, item) => acc + item.lesson.sections.filter((s) => Boolean(s.code)).length,
            0
          )

          return (
            <section
              key={group.moduleSlug}
              id={group.moduleSlug}
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70"
            >
              {/* Barra clicável para abrir/fechar o módulo */}
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleModule(group.moduleSlug)}
                className="flex w-full flex-col justify-between gap-2 bg-[var(--bg-subtle)]/75 px-4 py-3.5 text-left transition hover:bg-[var(--bg-subtle)] sm:flex-row sm:items-center sm:px-5 cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex h-6 min-w-[2rem] items-center justify-center rounded-md border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-1.5 font-mono text-xs font-bold text-[var(--accent)]">
                    {String(group.index).padStart(2, '0')}
                  </span>
                  <h3 className="truncate text-sm sm:text-base font-semibold text-[var(--fg)]">
                    {group.moduleName}
                  </h3>
                </div>

                <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-[var(--fg-muted)] sm:justify-end">
                  <span>{group.lessons.length} aulas</span>
                  {codeSectionsCount > 0 && (
                    <>
                      <span>&bull;</span>
                      <span>{codeSectionsCount} códigos</span>
                    </>
                  )}
                  <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[var(--fg)]">
                    <span>{isOpen ? 'Fechar' : 'Abrir'}</span>
                    <span aria-hidden="true" className="text-[var(--accent)]">
                      {isOpen ? '▾' : '▸'}
                    </span>
                  </span>
                </div>
              </button>

              {/* Árvore de aulas do módulo */}
              {isOpen && (
                <ol className="relative divide-y divide-[var(--border)]/70 border-t border-[var(--border)] p-3 sm:p-5">
                  {group.lessons.map(({ lesson, globalNumber }, lessonIdx) => {
                    const isLast = lessonIdx === group.lessons.length - 1
                    const codeCount = lesson.sections.filter((s) => Boolean(s.code)).length

                    return (
                      <li
                        key={lesson.id}
                        className="relative flex flex-col justify-between gap-4 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          {/* Nó e trilha vertical */}
                          <div className="relative flex flex-col items-center pt-0.5 shrink-0">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--accent)]/45 bg-[var(--bg-elevated)] font-mono text-xs font-semibold text-[var(--accent)]">
                              {String(globalNumber).padStart(2, '0')}
                            </span>
                            {!isLast && (
                              <span
                                aria-hidden="true"
                                className="mt-1 h-full min-h-[1.75rem] w-px bg-[var(--border)]"
                              />
                            )}
                          </div>

                          {/* Conteúdo da aula */}
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--fg-muted)]">
                              <span>aulas/{lesson.slug}</span>
                              {lesson.duration && (
                                <>
                                  <span>&bull;</span>
                                  <span>{lesson.duration}</span>
                                </>
                              )}
                              <span>&bull;</span>
                              <span>{lesson.sections.length} seções</span>
                              {codeCount > 0 && (
                                <>
                                  <span>&bull;</span>
                                  <span className="text-[var(--accent)]">
                                    {codeCount} {codeCount === 1 ? 'código' : 'códigos'}
                                  </span>
                                </>
                              )}
                            </div>

                            <h4 className="text-sm sm:text-base font-semibold text-[var(--fg)]">
                              {lesson.title}
                            </h4>
                            <p className="text-xs sm:text-sm leading-relaxed text-[var(--fg-muted)]">
                              {lesson.summary}
                            </p>
                          </div>
                        </div>

                        <Link
                          href={`/aulas/${lesson.slug}`}
                          className="inline-flex min-h-[38px] w-full shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-xs font-semibold text-[var(--fg)] transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] sm:w-auto"
                        >
                          Estudar &rarr;
                        </Link>
                      </li>
                    )
                  })}
                </ol>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}