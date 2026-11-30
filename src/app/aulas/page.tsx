import { Suspense } from 'react'
import Link from 'next/link'
import { LessonsCatalogClient } from '@/components/lessons-catalog-client'
import { LessonStageShell } from '@/components/lesson-stage-shell'

export default function AulasPage() {
  return (
    <LessonStageShell>
      <div className="mx-auto w-full max-w-5xl space-y-6">
        {/* Barra superior de rota e atalho */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
            Codelab João &bull; Trilha de Aulas
          </span>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="hidden sm:inline text-[var(--fg-muted)]">
              codelab/<span className="text-[var(--fg)]">aulas</span>
            </span>
            <Link
              href="/desafios"
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/85 px-3 py-1.5 text-[var(--fg-muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Ir para desafios &rarr;
            </Link>
          </div>
        </div>

        {/* Faixa de apresentação em dois blocos */}
        <div className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/90 p-5 sm:p-6 shadow-xl backdrop-blur-xl md:grid-cols-12 md:items-center">
          <div className="space-y-1.5 md:col-span-8">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
              Módulos e Aulas
            </h1>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
              Navegue pelos módulos na sequência ou escolha um tópico específico para estudar no
              seu ritmo.
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/85 px-4 py-3 font-mono text-xs text-[var(--fg-muted)] md:col-span-4">
            <div className="flex items-center justify-between text-[11px]">
              <span>trilha.index</span>
              <span className="text-emerald-500">ativa</span>
            </div>
            <p className="mt-1.5 truncate text-[var(--fg)]">
              <span className="text-[var(--accent)]">$</span> selecionar_modulo --ordem=trilha
            </p>
          </div>
        </div>

        {/* Área principal do catálogo */}
        <Suspense
          fallback={
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/90 p-6 sm:p-8 font-mono text-sm text-[var(--fg-muted)] shadow-xl backdrop-blur-xl">
              <span className="inline-flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] animate-ping" />
                <span>carregando trilha de aulas...</span>
              </span>
            </div>
          }
        >
          <div className="relative group/catalog">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[var(--accent)]/30 via-[var(--accent)]/10 to-[var(--accent)]/25 blur-xl opacity-60 transition-opacity duration-300 group-hover/catalog:opacity-100"
            />
            <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/95 p-4 sm:p-7 shadow-2xl backdrop-blur-xl">
              <LessonsCatalogClient />
            </div>
          </div>
        </Suspense>
      </div>
    </LessonStageShell>
  )
}