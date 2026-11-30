'use client'

import { useEffect, useState } from 'react'

interface LessonPlaygroundProps {
  initialCode?: string
  title?: string
}

const DEFAULT_CODE = `// Teste sua lógica em JavaScript aqui!
const nome = 'João'
const aulasFeitas = 2

console.log('Estudante:', nome)
console.log('Aulas praticadas:', aulasFeitas)
`

function runUserJavaScript(code: string): { logs: string[]; error: string | null } {
  const logs: string[] = []

  const formatArg = (arg: unknown): string => {
    if (typeof arg === 'string') return arg
    if (arg === null) return 'null'
    if (arg === undefined) return 'undefined'
    if (typeof arg === 'object') {
      try {
        return JSON.stringify(arg, null, 2)
      } catch {
        return String(arg)
      }
    }
    return String(arg)
  }

  const sandboxConsole = {
    log: (...args: unknown[]) => {
      logs.push(args.map(formatArg).join(' '))
    },
    warn: (...args: unknown[]) => {
      logs.push(`[aviso] ${args.map(formatArg).join(' ')}`)
    },
    error: (...args: unknown[]) => {
      logs.push(`[erro] ${args.map(formatArg).join(' ')}`)
    },
  }

  try {
    // Executa em escopo isolado passando apenas console customizado
    const fn = new Function('console', `"use strict";\n${code}`) as (
      c: typeof sandboxConsole
    ) => unknown
    const result = fn(sandboxConsole)

    if (logs.length === 0 && result !== undefined) {
      logs.push(`=> ${formatArg(result)}`)
    }

    return { logs, error: null }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    return { logs, error: message }
  }
}

export function LessonPlayground({
  initialCode,
  title = 'Playground JS Interativo',
}: LessonPlaygroundProps) {
  const baseCode = initialCode?.trim() ? initialCode : DEFAULT_CODE
  const [code, setCode] = useState(baseCode)
  const [logs, setLogs] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [hasRun, setHasRun] = useState(false)

  useEffect(() => {
    setCode(baseCode)
    setLogs([])
    setError(null)
    setHasRun(false)
  }, [baseCode])

  function handleRun() {
    const output = runUserJavaScript(code)
    setLogs(output.logs)
    setError(output.error)
    setHasRun(true)
  }

  function handleClear() {
    setLogs([])
    setError(null)
    setHasRun(false)
  }

  function handleReset() {
    setCode(baseCode)
    setLogs([])
    setError(null)
    setHasRun(false)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      handleRun()
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-lg">
      {/* Barra superior estilo editor */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
          <span className="truncate font-mono text-xs font-semibold text-[var(--fg)]">
            {title}
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-[var(--fg-muted)]">
            · Ctrl/Cmd + Enter para rodar
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--fg)] cursor-pointer"
          >
            Restaurar
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] hover:border-[var(--accent)] hover:text-[var(--fg)] cursor-pointer"
          >
            Limpar console
          </button>
          <button
            type="button"
            onClick={handleRun}
            className="rounded-lg bg-[var(--accent)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            ▶ Rodar
          </button>
        </div>
      </div>

      {/* Área de edição */}
      <div className="border-b border-[var(--border)] bg-[var(--bg)]">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={7}
          spellCheck={false}
          aria-label="Editor de código JavaScript"
          className="w-full resize-y bg-transparent p-4 font-mono text-xs sm:text-sm leading-6 text-[var(--fg)] outline-none"
        />
      </div>

      {/* Saída do console */}
      <div className="bg-[var(--bg-subtle)]/60 px-4 py-3">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-[var(--fg-muted)]">
          <span>console.output</span>
          <span>{error ? 'erro' : hasRun ? `${logs.length} linha(s)` : 'aguardando execução'}</span>
        </div>

        {error ? (
          <pre className="overflow-x-auto rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 font-mono text-xs text-rose-400">
            {error}
          </pre>
        ) : logs.length > 0 ? (
          <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 font-mono text-xs leading-6 text-emerald-400">
            {logs.join('\n')}
          </pre>
        ) : (
          <p className="rounded-xl border border-[var(--border)]/70 bg-[var(--bg)]/70 px-3 py-2 font-mono text-xs text-[var(--fg-muted)]">
            Clique em <strong className="text-[var(--fg)]">Rodar</strong> para ver o resultado aqui.
          </p>
        )}
      </div>
    </div>
  )
}