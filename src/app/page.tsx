import { Suspense } from 'react'
import Link from 'next/link'
import { HomeAuthActions } from '@/components/home-auth-actions'
import { LessonStageShell } from '@/components/lesson-stage-shell'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <LessonStageShell>
        <div className="mx-auto flex min-h-[calc(100vh-14rem)] w-full max-w-5xl items-center py-6 sm:py-10">
          <div className="grid w-full items-center gap-8 lg:grid-cols-12">
            {/* Coluna principal */}
            <div className="space-y-6 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                Lógica de programação e JavaScript do zero
              </span>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-[var(--fg)]">
                Aprenda programação escrevendo código de verdade.
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed">
                Módulos diretos ao ponto, desafios práticos e acompanhamento do seu progresso em um
                ambiente limpo e sem distrações.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-2 min-h-[44px]">
                <Link
                  href="/aulas"
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)] shadow-lg shadow-[var(--accent)]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
                >
                  Ver trilha de aulas →
                </Link>

                <Link
                  href="/desafios"
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/90 px-5 py-2.5 text-sm font-semibold text-[var(--fg)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)]"
                >
                  Praticar desafios
                </Link>

                <Suspense fallback={null}>
                  <HomeAuthActions variant="hero" />
                </Suspense>
              </div>
            </div>

            {/* Janela de código ilustrativa */}
            <div className="relative group/hero lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[var(--accent)]/35 via-[var(--accent)]/10 to-[var(--accent)]/25 blur-xl opacity-60 transition-opacity duration-300 group-hover/hero:opacity-100"
              />
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/95 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-[var(--accent)]/60">
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)]/80 px-4 py-3">
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-xs text-[var(--fg-muted)]">
                    codelab/<span className="text-[var(--fg)]">inicio.js</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                    live
                  </span>
                </div>

                <div className="overflow-x-auto px-4 py-4 font-mono text-xs sm:text-[13px] leading-6">
                  <p className="text-[var(--fg-muted)]">
                    <span className="text-[var(--accent)]">function</span>{' '}
                    <span className="text-[var(--fg)]">resolverDesafio</span>(entradas) {'{'}
                  </p>
                  <p className="text-[var(--fg-muted)] pl-4">
                    <span className="text-[var(--accent)]">const</span> resultado = entradas
                  </p>
                  <p className="text-[var(--fg-muted)] pl-8">
                    .<span className="text-sky-400">filter</span>(Boolean)
                  </p>
                  <p className="text-[var(--fg-muted)] pl-8">
                    .<span className="text-sky-400">map</span>((item) =&gt; item.trim())
                  </p>
                  <p className="text-[var(--fg-muted)] pl-4">
                    <span className="text-[var(--accent)]">return</span> resultado
                    <span
                      aria-hidden="true"
                      className="ml-1.5 inline-block h-3.5 w-2 translate-y-0.5 bg-[var(--accent)] animate-pulse"
                    />
                  </p>
                  <p className="text-[var(--fg-muted)]">{'}'}</p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/50 px-4 py-2.5 font-mono text-[11px] text-[var(--fg-muted)]">
                  <span>passo a passo · prática real</span>
                  <span className="text-emerald-500">● pronto</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </LessonStageShell>

      <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg-elevated)]/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-5xl flex-col sm:flex-row items-center justify-between gap-4 px-4 py-6 sm:px-8 text-xs text-[var(--fg-muted)]">
          <p className="font-mono">© 2026 Codelab João</p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/privacidade" className="hover:text-[var(--fg)] hover:underline">
              Política de Privacidade
            </Link>
            <Link href="/termos" className="hover:text-[var(--fg)] hover:underline">
              Termos de Uso
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}