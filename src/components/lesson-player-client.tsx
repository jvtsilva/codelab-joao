'use client'

import Link from 'next/link'
import { LESSONS, type Lesson } from '@/lib/lessons'

interface LessonPlayerClientProps {
  lesson: Lesson
}

export function LessonPlayerClient({ lesson }: LessonPlayerClientProps) {
  const sections = Array.isArray(lesson.sections) ? lesson.sections : []

  const currentIndex = LESSONS.findIndex((item) => item.slug === lesson.slug)
  const previousLesson = currentIndex > 0 ? LESSONS[currentIndex - 1] : null
  const nextLesson =
    currentIndex >= 0 && currentIndex < LESSONS.length - 1
      ? LESSONS[currentIndex + 1]
      : null

  return (
    <article className="min-w-0 space-y-5 sm:space-y-6">
      {/* Botão compacto para voltar às aulas */}
      <div className="flex min-w-0 items-center">
        <Link
          href="/aulas"
          className="inline-flex min-h-[34px] w-fit items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 px-3 py-1.5 text-xs font-semibold text-[var(--fg-muted)] hover:border-[var(--accent)]/60 hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <span aria-hidden="true">←</span>
          <span>Voltar para aulas</span>
        </Link>
      </div>

      {/* Cabeçalho direto da aula */}
      <header className="min-w-0 space-y-2 border-b border-[var(--border)] pb-4 sm:pb-5">
        <h1 className="break-words text-xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
          {lesson.title}
        </h1>

        {lesson.summary && (
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
            {lesson.summary}
          </p>
        )}
      </header>

      {/* Corpo da aula */}
      {sections.length > 0 ? (
        <div className="min-w-0 space-y-4">
          {sections.map((section, idx) => (
            <section
              key={`${lesson.slug}-section-${idx}`}
              className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-4 sm:p-6 shadow-xs"
            >
              {section.heading && (
                <h2 className="mb-3 min-w-0 break-words text-base font-semibold leading-snug tracking-tight text-[var(--fg)] sm:text-lg">
                  {section.heading}
                </h2>
              )}

              {section.body && (
                <p className="min-w-0 break-words text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
                  {section.body}
                </p>
              )}

              {section.code && (
                <pre className="mt-4 w-full max-w-full overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 font-mono text-xs leading-6 text-[var(--fg)] sm:p-4 sm:text-sm">
                  <code>{section.code}</code>
                </pre>
              )}
            </section>
          ))}
        </div>
      ) : (
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:p-5">
          Conteúdo da aula disponível na trilha.
        </div>
      )}

      {/* Rodapé de navegação entre aulas */}
      <nav
        aria-label="Navegação entre aulas"
        className="grid gap-3 border-t border-[var(--border)] pt-5 sm:grid-cols-2"
      >
        {previousLesson ? (
          <Link
            href={`/aulas/${previousLesson.slug}`}
            className="group flex min-w-0 flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 px-4 py-3 text-left motion-safe:transition-transform motion-safe:duration-150 motion-safe:hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="text-xs font-semibold text-[var(--fg-muted)] group-hover:text-[var(--accent)]">
              ← Aula anterior
            </span>
            <span className="mt-0.5 truncate text-sm font-semibold text-[var(--fg)]">
              {previousLesson.title}
            </span>
          </Link>
        ) : (
          <Link
            href="/aulas"
            className="group flex min-w-0 flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)]/50 px-4 py-3 text-left hover:border-[var(--accent)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="text-xs font-semibold text-[var(--fg-muted)] group-hover:text-[var(--accent)]">
              ← Início da trilha
            </span>
            <span className="mt-0.5 truncate text-sm font-semibold text-[var(--fg)]">
              Voltar para módulos e aulas
            </span>
          </Link>
        )}

        {nextLesson ? (
          <Link
            href={`/aulas/${nextLesson.slug}`}
            className="group flex min-w-0 flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 px-4 py-3 text-right motion-safe:transition-transform motion-safe:duration-150 motion-safe:hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="text-xs font-semibold text-[var(--accent)]">
              Próxima aula →
            </span>
            <span className="mt-0.5 truncate text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
              {nextLesson.title}
            </span>
          </Link>
        ) : (
          <Link
            href="/aulas"
            className="group flex min-w-0 flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)]/50 px-4 py-3 text-right hover:border-[var(--accent)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="text-xs font-semibold text-[var(--accent)]">
              Concluir trilha →
            </span>
            <span className="mt-0.5 truncate text-sm font-semibold text-[var(--fg)]">
              Voltar para módulos e aulas
            </span>
          </Link>
        )}
      </nav>
    </article>
  )
}