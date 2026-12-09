import Link from 'next/link'
import { LessonsCatalogClient } from '@/components/lessons-catalog-client'
import { LessonStageShell } from '@/components/lesson-stage-shell'

export default function AulasPage() {
  return (
    <LessonStageShell>
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Codelab João · Fundamentos
          </span>

          <Link
            href="/desafios"
            className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--fg-muted)] motion-safe:transition-transform motion-safe:duration-150 motion-safe:hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span>Ir para desafios</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
            Trilha de Lógica e Fundamentos
          </h1>
          <p className="text-sm text-[var(--fg-muted)] sm:text-base">
            Comece do zero e avance aula por aula na base da programação.
          </p>
        </div>

        <LessonsCatalogClient />
      </div>
    </LessonStageShell>
  )
}
