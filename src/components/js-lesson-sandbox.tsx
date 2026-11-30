'use client'

import { useState } from 'react'

interface JsLessonSandboxProps {
  initialCode?: string
}

const DEFAULT_CODE = `// Teste sua lógica em JavaScript aqui
const idade = 18

if (idade >= 18) {
  console.log("Pode tirar habilitação")
} else {
  console.log("Ainda não pode")
}`

function formatArg(arg: unknown): string {
  if (typeof arg === 'string') return arg
  if (arg === undefined) return 'undefined'
  if (arg === null) return 'null'
  if (typeof arg === 'object') {
    try {
      return JSON.stringify(arg, null, 2)
    } catch {
      return String(arg)
    }
  }
  return String(arg)
}

export function JsLessonSandbox({ initialCode = DEFAULT_CODE }: JsLessonSandboxProps) {
  const [code, setCode] = useState(initialCode)
  const [logs, setLogs] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)

  function handleRun() {
    setError(null)
    const capturedLogs: string[] = []

    const customConsole = {
      log: (...args: unknown[]) => {
        capturedLogs.push(args.map(formatArg).join(' '))
      },
      warn: (...args: unknown[]) => {
        capturedLogs.push(`Aviso: ${args.map(formatArg).join(' ')}`)
      },
      error: (...args: unknown[]) => {
        capturedLogs.push(`Erro: ${args.map(formatArg).join(' ')}`)
      },
    }

    try {
      // Executa no escopo local passando um console controlado
      // eslint-disable-next-line no-new-func
      const runner = new Function('console', `"use strict";\n${code}`)
      const returnValue = runner(customConsole)

      if (capturedLogs.length === 0 && returnValue !== undefined) {
        capturedLogs.push(`Resultado: ${formatArg(returnValue)}`)
      }

      setLogs(capturedLogs.length > 0 ? capturedLogs : ['Código executado sem saída no console.'])
    } catch (err) {
      setLogs([])
      setError(err instanceof Error ? err.message : 'Erro ao executar o código JavaScript.')
    }
  }

  function handleReset() {
    setCode(initialCode)
    setLogs([])
    setError(null)
  }

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Laboratório JS
          </span>
          <h2 className="text-base font-semibold text-[var(--fg)]">
            Teste seu código na aula
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-[var(--border)] px-3 py-1.5 font-mono text-xs text-[var(--fg-muted)] transition hover:text-[var(--fg)] cursor-pointer"
          >
            Resetar
          </button>
          <button
            type="button"
            onClick={handleRun}
            className="rounded-lg bg-[var(--accent)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent-fg)] transition hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            Rodar código
          </button>
        </div>
      </div>

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={8}
        spellCheck={false}
        aria-label="Editor de código JavaScript"
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5 font-mono text-xs sm:text-sm leading-relaxed text-[var(--fg)] outline-none focus:border-[var(--accent)]"
      />

      <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5">
        <div className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
          Saída
        </div>

        {error ? (
          <pre className="whitespace-pre-wrap font-mono text-xs text-[var(--danger)]">
            {error}
          </pre>
        ) : logs.length > 0 ? (
          <pre className="whitespace-pre-wrap font-mono text-xs text-[var(--fg)]">
            {logs.join('\n')}
          </pre>
        ) : (
          <p className="font-mono text-xs text-[var(--fg-muted)]">
            Clique em &ldquo;Rodar código&rdquo; para ver o resultado aqui.
          </p>
        )}
      </div>
    </section>
  )
}