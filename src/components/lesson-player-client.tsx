'use client'

import { useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { LESSONS } from '@/lib/lessons'
import { LessonPlayground } from '@/components/lesson-playground'

type LessonItem = (typeof LESSONS)[number]

export function LessonPlayerClient({ lesson }: { lesson: LessonItem }) {
  const playgroundRef = useRef<HTMLDivElement | null>(null)

  const firstCode = useMemo(() => {
    const found = lesson.sections.find((s) => Boolean(s.code?.trim()))
    return found?.code
  }, [lesson.sections])

  const [playgroundCode, setPlaygroundCode] = useState<string | undefined>(firstCode)
  const [playgroundTitle, setPlaygroundTitle] = useState<string>(
    `Playground · ${lesson.title}`
  )

  const currentIndex = useMemo(
    () => LESSONS.findIndex((item) => item.slug === lesson.slug),
    [lesson.slug]
  )

  const prevLesson = currentIndex > 0 ? LESSONS[currentIndex - 1] : null
  const nextLesson =
    currentIndex >= 0 && currentIndex < LESSONS.length - 1
      ? LESSONS[currentIndex + 1]
      : null

  function handleLoadInPlayground(code: string, sectionHeading: string, sectionNumber: number) {
    setPlaygroundCode(code)
    setPlaygroundTitle(`Seção ${String(sectionNumber).padStart(2, '0')} · ${sectionHeading}`)
    playgroundRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  return (
    <article className="space-y-6">
      {/* Barra superior estilo editor */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)]/80 px-4 py-3">
        <Link
          href="/aulas"
          className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] transition hover:text-[var(--accent)]"
        >
          <span>&larr;</span>
          <span>Voltar para aulas</span>
        </Link>

        <div className="flex items-center gap-3 font-mono text-xs text-[var(--fg-muted)]">
          <span>{lesson.module}</span>
          {lesson.duration && (
            <>
              <span>&bull;</span>
              <span className="text-[var(--accent)]">{lesson.duration}</span>
            </>
          )}
        </div>
      </div>

      {/* Cabeçalho da aula */}
      <header className="space-y-2.5 border-b border-[var(--border)] pb-6">
        <p className="font-mono text-xs text-[var(--accent)]">aulas/{lesson.slug}</p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
          {lesson.title}
        </h1>
        {lesson.summary && (
          <p className="text-sm sm:text-base leading-relaxed text-[var(--fg-muted)]">
            {lesson.summary}
          </p>
        )}
      </header>

      {/* Seções e códigos da aula */}
      <div className="space-y-6">
        {lesson.sections.map((section, index) => (
          <section
            key={`${section.heading}-${index}`}
            className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/75 p-4 sm:p-6"
          >
            <h2 className="text-base sm:text-lg font-semibold text-[var(--fg)]">
              {section.heading}
            </h2>
            <p className="text-sm sm:text-[15px] leading-7 text-[var(--fg-muted)] whitespace-pre-line">
              {section.body}
            </p>

            {section.code && (
              <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-inner">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)]/80 px-4 py-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>

                  <span className="font-mono text-xs text-[var(--fg-muted)]">
                    secao-{String(index + 1).padStart(2, '0')}.js
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      handleLoadInPlayground(section.code!, section.heading, index + 1)
                    }
                    className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] cursor-pointer"
                  >
                    Testar &rarr;
                  </button>
                </div>

                <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-[13px] leading-6 text-[var(--fg)]">
                  <code>{section.code}</code>
                </pre>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Área prática para codar e testar na aula */}
      <div ref={playgroundRef} className="space-y-2.5 pt-2">
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            &gt;_ laboratório prático
          </span>
          <span className="font-mono text-[11px] text-[var(--fg-muted)]">
            edite e execute sem sair da aula
          </span>
        </div>
        <LessonPlayground initialCode={playgroundCode} title={playgroundTitle} />
      </div>

      {/* Navegação entre aulas */}
      {(prevLesson || nextLesson) && (
        <nav
          aria-label="Navegação entre aulas"
          className="flex flex-col justify-between gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center"
        >
          {prevLesson ? (
            <Link
              href={`/aulas/${prevLesson.slug}`}
              className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-xs text-[var(--fg)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              &larr; Anterior: {prevLesson.title}
            </Link>
          ) : (
            <span />
          )}

          {nextLesson && (
            <Link
              href={`/aulas/${nextLesson.slug}`}
              className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-fg)] transition hover:bg-[var(--accent-hover)]"
            >
              Próxima: {nextLesson.title} &rarr;
            </Link>
          )}
        </nav>
      )}
    </article>
  )
}