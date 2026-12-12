'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { ChallengeTestCase, JsChallenge } from '@/data/challenges'
import {
  ChallengeCompletionToggle,
  persistChallengeCompletionToDb,
  readLocalCompletedChallenges,
  writeLocalCompletedChallenges,
} from '@/components/challenge-completion-toggle'

interface TestOutcome {
  label: string
  passed: boolean
  received: string
  expected: string
  error?: string
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true
  if (typeof a !== typeof b || a === null || b === null) return false

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false
    return a.every((item, idx) => deepEqual(item, b[idx]))
  }

  if (typeof a === 'object' && typeof b === 'object') {
    const recordA = a as Record<string, unknown>
    const recordB = b as Record<string, unknown>
    const keysA = Object.keys(recordA)
    const keysB = Object.keys(recordB)
    if (keysA.length !== keysB.length) return false
    return keysA.every((key) => deepEqual(recordA[key], recordB[key]))
  }

  return false
}

function formatValue(value: unknown): string {
  if (value === undefined) return 'undefined'
  try {
    return JSON.stringify(value)
  } catch {
    return String(value)
  }
}

function evaluateChallenge(
  code: string,
  functionName: string,
  testCases: ChallengeTestCase[]
): { outcomes: TestOutcome[]; runtimeError: string | null } {
  let runner: ((...args: unknown[]) => unknown) | undefined

  try {
    const factory = new Function(
      `${code}\nreturn typeof ${functionName} === 'function' ? ${functionName} : undefined;`
    )
    runner = factory() as ((...args: unknown[]) => unknown) | undefined
  } catch (err) {
    return {
      outcomes: [],
      runtimeError:
        err instanceof Error ? err.message : 'Erro de sintaxe no código JavaScript.',
    }
  }

  if (typeof runner !== 'function') {
    return {
      outcomes: [],
      runtimeError: `A função "${functionName}" não foi encontrada ou não é uma função.`,
    }
  }

  const outcomes = testCases.map((testCase) => {
    try {
      const clonedArgs = structuredClone(testCase.args) as unknown[]
      const actual = runner(...clonedArgs)
      const passed = deepEqual(actual, testCase.expected)

      return {
        label: testCase.label,
        passed,
        received: formatValue(actual),
        expected: formatValue(testCase.expected),
      }
    } catch (err) {
      return {
        label: testCase.label,
        passed: false,
        received: 'erro',
        expected: formatValue(testCase.expected),
        error: err instanceof Error ? err.message : 'Erro durante a execução.',
      }
    }
  })

  return { outcomes, runtimeError: null }
}

export function ChallengeRunner({
  challenge,
  nextChallenge,
}: {
  challenge: JsChallenge
  nextChallenge: JsChallenge | null
}) {
  const [code, setCode] = useState(challenge.starterCode)
  const [showHint, setShowHint] = useState(false)
  const [outcomes, setOutcomes] = useState<TestOutcome[]>([])
  const [runtimeError, setRuntimeError] = useState<string | null>(null)
  const [toggleKey, setToggleKey] = useState(0)

  function handleRunTests() {
    const result = evaluateChallenge(code, challenge.functionName, challenge.testCases)
    setOutcomes(result.outcomes)
    setRuntimeError(result.runtimeError)

    if (
      !result.runtimeError &&
      result.outcomes.length > 0 &&
      result.outcomes.every((item) => item.passed)
    ) {
      const current = readLocalCompletedChallenges()
      if (!current.includes(challenge.slug)) {
        writeLocalCompletedChallenges([...current, challenge.slug])
        setToggleKey((prev) => prev + 1)
      }
      void persistChallengeCompletionToDb(challenge.slug, true)
    }
  }

  function handleResetCode() {
    setCode(challenge.starterCode)
    setOutcomes([])
    setRuntimeError(null)
  }

  const passedCount = outcomes.filter((item) => item.passed).length
  const allPassed =
    !runtimeError && outcomes.length > 0 && passedCount === outcomes.length

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Topo do desafio */}
      <header className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Link
              href="/desafios"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-medium text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span aria-hidden="true">←</span>
              <span>Todos os desafios</span>
            </Link>

            <span className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono font-semibold text-[var(--fg-muted)]">
              #{String(challenge.number).padStart(2, '0')}
            </span>

            <span
              className={`rounded-xl border px-2.5 py-1 font-medium ${
                challenge.difficulty === 'Iniciante'
                  ? 'border-[var(--success)]/35 bg-[var(--success)]/10 text-[var(--success)]'
                  : 'border-[var(--accent)]/35 bg-[var(--accent)]/10 text-[var(--accent)]'
              }`}
            >
              {challenge.difficulty}
            </span>

            <span className="font-mono text-[var(--fg-muted)]">{challenge.topic}</span>
          </div>

          <ChallengeCompletionToggle
            key={`${challenge.slug}-${toggleKey}`}
            challengeSlug={challenge.slug}
          />
        </div>

        <div className="mt-4 space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
            {challenge.title}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
            {challenge.statement}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex min-h-[34px] items-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
          >
            {showHint ? 'Ocultar dica' : 'Ver dica'}
          </button>
        </div>

        {showHint && (
          <div className="mt-3 rounded-xl border border-[var(--accent)]/35 bg-[var(--accent)]/8 px-4 py-3 text-xs leading-relaxed text-[var(--fg)] sm:text-sm">
            <strong className="font-semibold text-[var(--accent)]">Dica: </strong>
            {challenge.hint}
          </div>
        )}
      </header>

      {/* Editor e testes */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between gap-2">
            <label
              htmlFor="challenge-code-editor"
              className="font-mono text-xs font-semibold text-[var(--fg)]"
            >
              {challenge.functionName}.js
            </label>

            <button
              type="button"
              onClick={handleResetCode}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
            >
              Resetar código
            </button>
          </div>

          <textarea
            id="challenge-code-editor"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            rows={12}
            className="min-h-[260px] w-full flex-1 resize-y rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed text-[var(--fg)] sm:text-sm focus-visible:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleRunTests}
              className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
            >
              Executar testes
            </button>

            {allPassed && nextChallenge && (
              <Link
                href={`/desafios/${nextChallenge.slug}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--success)]/45 bg-[var(--success)]/12 px-4 py-2 text-xs font-semibold text-[var(--success)] hover:bg-[var(--success)]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span>Próximo desafio</span>
                <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[var(--fg)]">Casos de teste</h2>
            {outcomes.length > 0 && (
              <span
                className={`font-mono text-xs font-semibold ${
                  allPassed ? 'text-[var(--success)]' : 'text-[var(--fg-muted)]'
                }`}
              >
                {passedCount} / {outcomes.length} aprovados
              </span>
            )}
          </div>

          {runtimeError && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 font-mono text-xs text-rose-400"
            >
              {runtimeError}
            </div>
          )}

          <ul className="space-y-2.5">
            {challenge.testCases.map((testCase, idx) => {
              const outcome = outcomes[idx]
              const statusClass = outcome
                ? outcome.passed
                  ? 'border-[var(--success)]/40 bg-[var(--success)]/8'
                  : 'border-rose-500/35 bg-rose-500/8'
                : 'border-[var(--border)] bg-[var(--bg)]'

              return (
                <li
                  key={`${testCase.label}-${idx}`}
                  className={`rounded-xl border p-3.5 text-xs ${statusClass}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[var(--fg)]">
                      {testCase.label}
                    </span>
                    {outcome && (
                      <span
                        className={`font-mono font-semibold ${
                          outcome.passed ? 'text-[var(--success)]' : 'text-rose-400'
                        }`}
                      >
                        {outcome.passed ? 'PASSOU' : 'FALHOU'}
                      </span>
                    )}
                  </div>

                  <div className="mt-1.5 space-y-1 font-mono text-[11px] text-[var(--fg-muted)]">
                    <div>Esperado: {formatValue(testCase.expected)}</div>
                    {outcome && <div>Obtido: {outcome.received}</div>}
                    {outcome?.error && (
                      <div className="text-rose-400">Erro: {outcome.error}</div>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </div>
  )
}
