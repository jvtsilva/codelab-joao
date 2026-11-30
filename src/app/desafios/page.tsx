import Link from 'next/link'
import { JS_CHALLENGES } from '@/data/challenges'
import { LessonStageShell } from '@/components/lesson-stage-shell'

export default function DesafiosPage() {
  const beginnerCount = JS_CHALLENGES.filter((item) => item.difficulty === 'Iniciante').length
  const intermediateCount = JS_CHALLENGES.filter(
    (item) => item.difficulty === 'Intermediário'
  ).length

  return (
    <LessonStageShell>
      <div className="mx-auto w-full max-w-5xl space-y-8">
        {/* Badge superior */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
            Prática de Lógica · JavaScript
          </span>

          <span className="hidden sm:inline font-mono text-xs text-[var(--fg-muted)]">
            codelab/<span className="text-[var(--fg)]">desafios</span>
          </span>
        </div>

        {/* Hero + miniterminal de estatísticas */}
        <div className="relative group/header">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[var(--accent)]/30 via-[var(--accent)]/10 to-[var(--accent)]/25 blur-xl opacity-60 transition-opacity duration-300 group-hover/header:opacity-100"
          />
          <div className="relative grid gap-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/95 p-5 sm:p-7 shadow-2xl backdrop-blur-xl lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-7">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
                Desafios de Lógica
              </h1>
              <p className="max-w-2xl text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
                Resolva problemas curtos e objetivos para treinar condicionais, arrays, loops e
                manipulação de strings antes de avançar para projetos maiores.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2 font-mono text-xs text-[var(--fg-muted)]">
                <span className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5">
                  Total: <strong className="text-[var(--fg)]">{JS_CHALLENGES.length}</strong>
                </span>
                <span className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5">
                  Iniciante: <strong className="text-[var(--success)]">{beginnerCount}</strong>
                </span>
                <span className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5">
                  Intermediário:{' '}
                  <strong className="text-[var(--accent)]">{intermediateCount}</strong>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]/90 shadow-inner">
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)]/80 px-4 py-2.5 font-mono text-xs text-[var(--fg-muted)]">
                <span>suite.config.ts</span>
                <span className="text-emerald-500">pronto</span>
              </div>
              <div className="px-4 py-3 font-mono text-xs leading-6 text-[var(--fg-muted)]">
                <p>
                  <span className="text-[var(--accent)]">const</span> desafios ={' '}
                  <span className="text-sky-400">{JS_CHALLENGES.length}</span>
                </p>
                <p>
                  <span className="text-[var(--accent)]">const</span> runtime ={' '}
                  <span className="text-amber-400">&apos;javascript-sandbox&apos;</span>
                </p>
                <p>
                  <span className="text-[var(--accent)]">const</span> status ={' '}
                  <span className="text-emerald-400">&apos;aguardando_solucao&apos;</span>
                  <span
                    aria-hidden="true"
                    className="ml-1.5 inline-block h-3.5 w-2 translate-y-0.5 bg-[var(--accent)] animate-pulse"
                  />
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de desafios */}
        {JS_CHALLENGES.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/90 p-6 font-mono text-sm text-[var(--fg-muted)] shadow-xl backdrop-blur-xl">
            Nenhum desafio cadastrado no momento.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {JS_CHALLENGES.map((challenge) => (
              <Link
                key={challenge.slug}
                href={`/desafios/${challenge.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/90 p-6 shadow-lg backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-xl hover:shadow-[var(--accent)]/10"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-[var(--fg-muted)]">
                      #{String(challenge.number).padStart(2, '0')} · {challenge.topic}
                    </span>
                    <span
                      className={`rounded-lg border px-2.5 py-0.5 ${
                        challenge.difficulty === 'Iniciante'
                          ? 'border-[var(--success)]/40 bg-[var(--success)]/10 text-[var(--success)]'
                          : 'border-[var(--accent)]/40 bg-[var(--accent)]/10 text-[var(--accent)]'
                      }`}
                    >
                      {challenge.difficulty}
                    </span>
                  </div>

                  <h2 className="text-xl font-semibold tracking-tight text-[var(--fg)] transition group-hover:text-[var(--accent)]">
                    {challenge.title}
                  </h2>

                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                    {challenge.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--accent)]">
                  <span className="truncate">Função: {challenge.functionName}()</span>
                  <span className="shrink-0 transition group-hover:translate-x-0.5">
                    Resolver →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </LessonStageShell>
  )
}