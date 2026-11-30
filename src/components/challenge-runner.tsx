'use client'

import { useState } from 'react'
import type { JsChallenge } from '@/data/challenges'

interface TestResult {
  label: string
  passed: boolean
  expectedText: string
  actualText: string
  error?: string
}

function formatValue(value: unknown): string {
  try {
    return JSON.stringify(value)
  } catch {
    return String(value)
  }
}

export function ChallengeRunner({ challenge }: { challenge: JsChallenge }) {
  const [code, setCode] = useState(challenge.starterCode)
  const [showHint, setShowHint] = useState(false)
  const [results, setResults] = useState<TestResult[] | null>(null)
  const [runtimeError, setRuntimeError] = useState<string | null>(null)

  function handleRunTests() {
    setRuntimeError(null)

    try {
      const factory = new Function(
        `${code}\nif (typeof ${challenge.functionName} !== "function") {\n  throw new Error("A função ${challenge.functionName} não foi encontrada.");\n}\nreturn ${challenge.functionName};`
      )
      const fn = factory() as (...args: unknown[]) => unknown

      const nextResults: TestResult[] = challenge.testCases.map((testCase) => {
        try {
          const actual = fn(...testCase.args)
          const expectedText = formatValue(testCase.expected)
          const actualText = formatValue(actual)
          return {
            label: testCase.label,
            passed: actualText === expectedText,
            expectedText,
            actualText,
          }
        } catch (err) {
          return {
            label: testCase.label,
            passed: false,
            expectedText: formatValue(testCase.expected),
            actualText: 'Erro na execução',
            error: err instanceof Error ? err.message : 'Erro desconhecido',
          }
        }
      })

      setResults(nextResults)
    } catch (err) {
      setResults(null)
      setRuntimeError(err instanceof Error ? err.message : 'Erro de sintaxe no código.')
    }
  }

  function handleReset() {
    setCode(challenge.starterCode)
    setResults(null)
    setRuntimeError(null)
  }

  const allPassed = results !== null && results.length > 0 && results.every((r) => r.passed)

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="text-[var(--accent)]">
            Desafio #{String(challenge.number).padStart(2, '0')} · {challenge.topic}
          </span>
          <span className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[var(--fg-muted)]">
            {challenge.difficulty}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
          {challenge.title}
        </h1>

        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          {challenge.statement}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 font-mono text-xs text-[var(--fg)] hover:border-[var(--accent)]"
          >
            {showHint ? 'Esconder dica' : 'Ver dica'}
          </button>
          <span className="font-mono text-xs text-[var(--fg-muted)]">
            Assinatura esperada:{' '}
            <code className="text-[var(--accent)]">{challenge.functionName}(...)</code>
          </span>
        </div>

        {showHint && (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 text-xs sm:text-sm text-[var(--fg-muted)]">
            <strong className="font-mono text-[var(--accent)]">Dica:</strong> {challenge.hint}
          </div>
        )}
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5">
          <span className="font-mono text-xs text-[var(--fg-muted)]">solucao.js</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]"
            >
              Resetar
            </button>
            <button
              type="button"
              onClick={handleRunTests}
              className="rounded-md bg-[var(--accent)] px-3.5 py-1 font-mono text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]"
            >
              Rodar testes
            </button>
          </div>
        </div>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          rows={10}
          aria-label="Editor de código JavaScript"
          className="w-full resize-y bg-[var(--bg)] p-4 font-mono text-sm leading-relaxed text-[var(--fg)] focus:outline-none"
        />
      </div>

      {runtimeError && (
        <div className="rounded-xl border border-[var(--danger)]/50 bg-[var(--danger)]/10 p-4 font-mono text-xs sm:text-sm text-[var(--danger)]">
          {runtimeError}
        </div>
      )}

      {results && (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
            <h2 className="text-base font-semibold text-[var(--fg)]">Resultado dos Testes</h2>
            <span
              className={`rounded-md px-2.5 py-0.5 font-mono text-xs font-medium ${
                allPassed
                  ? 'bg-[var(--success)]/15 text-[var(--success)]'
                  : 'bg-[var(--danger)]/15 text-[var(--danger)]'
              }`}
            >
              {results.filter((r) => r.passed).length}/{results.length} aprovados
            </span>
          </div>

          <ul className="space-y-2.5">
            {results.map((item) => (
              <li
                key={item.label}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 text-xs font-mono space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--fg)]">{item.label}</span>
                  <span className={item.passed ? 'text-[var(--success)]' : 'text-[var(--danger)]'}>
                    {item.passed ? 'PASSOU' : 'FALHOU'}
                  </span>
                </div>
                {!item.passed && (
                  <div className="text-[var(--fg-muted)] space-y-0.5 pt-1">
                    <div>Esperado: {item.expectedText}</div>
                    <div>Recebido: {item.error ?? item.actualText}</div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}