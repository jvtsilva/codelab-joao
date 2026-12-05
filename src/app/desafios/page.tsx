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
      <div className="mx-auto w-full max-w-6xl space-y-6">
        {/* Cabeçalho editorial */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-7 shadow-xs">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2.5 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                Prática de Lógica · JavaScript
              </span>

              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
                Desafios de Lógica
              </h1>

              <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
                Problemas curtos e objetivos para treinar condicionais, arrays, loops e
                manipulação de strings antes de avançar para projetos maiores.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--fg-muted)] shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5">
                <span>Total</span>
                <strong className="font-mono font-semibold text-[var(--fg)]">
                  {String(JS_CHALLENGES.length).padStart(2, '0')}
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5">
                <span>Iniciante</span>
                <strong className="font-mono font-semibold text-[var(--success)]">
                  {String(beginnerCount).padStart(2, '0')}
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5">
                <span>Intermediário</span>
                <strong className="font-mono font-semibold text-[var(--accent)]">
                  {String(intermediateCount).padStart(2, '0')}
                </strong>
              </span>
            </div>
          </div>
        </div>

        {/* Lista de desafios */}
        {JS_CHALLENGES.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-sm text-[var(--fg-muted)] shadow-xs">
            Nenhum desafio cadastrado no momento.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {JS_CHALLENGES.map((challenge) => (
              <Link
                key={challenge.slug}
                href={`/desafios/${challenge.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 shadow-xs motion-safe:transition-transform motion-safe:duration-150 motion-safe:hover:-translate-y-0.5 hover:border-[var(--accent)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-transparent group-hover:bg-[var(--accent)]"
                />

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="inline-flex h-6 min-w-[1.75rem] items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-1.5 font-mono text-[11px] font-semibold text-[var(--fg-muted)] group-hover:border-[var(--accent)]/40 group-hover:text-[var(--accent)]">
                        {String(challenge.number).padStart(2, '0')}
                      </span>
                      <span className="truncate font-mono text-xs text-[var(--fg-muted)]">
                        {challenge.topic}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 rounded-lg border px-2.5 py-0.5 text-xs font-medium ${
                        challenge.difficulty === 'Iniciante'
                          ? 'border-[var(--success)]/35 bg-[var(--success)]/10 text-[var(--success)]'
                          : 'border-[var(--accent)]/35 bg-[var(--accent)]/10 text-[var(--accent)]'
                      }`}
                    >
                      {challenge.difficulty}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)] group-hover:text-[var(--accent)]">
                    {challenge.title}
                  </h2>

                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                    {challenge.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)]/80 pt-4 text-xs">
                  <code className="truncate rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-1 font-mono text-[11px] text-[var(--fg-muted)] group-hover:text-[var(--fg)]">
                    {challenge.functionName}()
                  </code>

                  <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--accent)] motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5">
                    <span>Resolver</span>
                    <span aria-hidden="true">→</span>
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