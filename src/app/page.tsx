import { Suspense } from 'react'
import Link from 'next/link'
import { HomeAuthActions } from '@/components/home-auth-actions'
import { LessonStageShell } from '@/components/lesson-stage-shell'

const COMO_FUNCIONA = [
  {
    step: '01 · Base sem pressa',
    title: 'Entenda a lógica do zero',
    description:
      'Comece pelo que é programar, como o computador lê instruções e como funciona o JavaScript, com explicações calmas e erros comuns explicados.',
  },
  {
    step: '02 · Prática real',
    title: 'Execute direto no terminal',
    description:
      'Salve os scripts das lições e rode com node arquivo.js para ver o resultado na hora, sem depender de tela ou configuração complexa.',
  },
  {
    step: '03 · Fixação',
    title: 'Teste nos desafios práticos',
    description:
      'Resolva exercícios com casos de teste claros e acompanhe sua evolução no seu ritmo até ganhar confiança de verdade.',
  },
]

export default function HomePage() {
  return (
    <>
      <LessonStageShell>
        <div className="mx-auto w-full max-w-5xl space-y-12">
          <div className="grid w-full items-center gap-8 lg:grid-cols-12">
            {/* Coluna principal */}
            <div className="space-y-6 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                Lógica de programação e JavaScript do zero
              </span>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-[var(--fg)] sm:text-5xl">
                Aprenda programação escrevendo código de verdade.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
                O intuito do Codelab João é ensinar lógica de programação e JavaScript do zero no
                terminal, sem pressa, com lições passo a passo, desafios práticos e acompanhamento
                do seu progresso.
              </p>

              <div className="flex min-h-[44px] flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="/aulas"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)] shadow-lg shadow-[var(--accent)]/20 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] sm:w-auto"
                >
                  Ver trilha de aulas →
                </Link>

                <Link
                  href="/desafios"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--fg)] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)] sm:w-auto"
                >
                  Praticar desafios
                </Link>

                <Suspense fallback={null}>
                  <HomeAuthActions variant="hero" />
                </Suspense>
              </div>
            </div>

            {/* Janela de código ilustrativa */}
            <div className="group/hero relative lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[var(--accent)]/35 via-[var(--accent)]/10 to-[var(--accent)]/25 opacity-60 blur-xl"
              />
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3">
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-xs text-[var(--fg-muted)]">
                    codelab/<span className="text-[var(--fg)]">aula-01.js</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                    node
                  </span>
                </div>

                <div className="overflow-x-auto px-4 py-4 font-mono text-xs leading-6 sm:text-[13px]">
                  <p className="text-[var(--fg-muted)]">
                    <span className="text-[var(--accent)]">const</span>{' '}
                    <span className="text-[var(--fg)]">nota</span> ={' '}
                    <span className="text-amber-400">8</span>
                  </p>
                  <p className="text-[var(--fg-muted)]">
                    <span className="text-[var(--accent)]">if</span> (nota &gt;={' '}
                    <span className="text-amber-400">7</span>) {'{'}
                  </p>
                  <p className="pl-4 text-[var(--fg-muted)]">
                    console.<span className="text-sky-400">log</span>(
                    <span className="text-emerald-400">&quot;Aprovado no terminal!&quot;</span>)
                  </p>
                  <p className="text-[var(--fg-muted)]">
                    {'}'} <span className="text-[var(--accent)]">else</span> {'{'}
                  </p>
                  <p className="pl-4 text-[var(--fg-muted)]">
                    console.<span className="text-sky-400">log</span>(
                    <span className="text-emerald-400">&quot;Continue praticando&quot;</span>)
                  </p>
                  <p className="text-[var(--fg-muted)]">
                    {'}'}
                    <span
                      aria-hidden="true"
                      className="ml-1.5 inline-block h-3.5 w-2 translate-y-0.5 bg-[var(--accent)]"
                    />
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 font-mono text-[11px] text-[var(--fg-muted)]">
                  <span>passo a passo · prática real</span>
                  <span className="text-emerald-500">● pronto</span>
                </div>
              </div>
            </div>
          </div>

          {/* Intuito e fluxo de estudo direto na tela inicial */}
          <section
            aria-label="Como funciona o Codelab João"
            className="grid gap-4 sm:grid-cols-3"
          >
            {COMO_FUNCIONA.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/95 p-5 shadow-sm"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                  {item.step}
                </p>
                <h2 className="mt-2 text-base font-semibold text-[var(--fg)]">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </section>
        </div>
      </LessonStageShell>

      <footer className="relative z-20 mt-auto w-full border-t border-[var(--border)] bg-[var(--bg-elevated)]">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs text-[var(--fg-muted)] sm:flex-row sm:px-8">
          <p className="font-mono">Feito com amor - Codelab João</p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/privacidade"
              className="transition-colors hover:text-[var(--fg)] hover:underline"
            >
              Política de Privacidade
            </Link>
            <Link
              href="/termos"
              className="transition-colors hover:text-[var(--fg)] hover:underline"
            >
              Termos de Uso
            </Link>
          </div>
        </div>
      </footer>
    </>
  )
}