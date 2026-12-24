'use client'

import React, { useEffect, useRef, useState } from 'react'
import { isChristmasActive } from '@/lib/holiday'

type LogType = 'cmd' | 'out' | 'err' | 'warn' | 'info'

interface LogEntry {
  id: string
  type: LogType
  text: string
}

const INITIAL_CODE = `// Escreva seu código JS e aperte Ctrl+Enter (ou clique em Rodar)
const somar = (a, b) => a + b;

console.log("Soma:", somar(15, 27));
return ["JS", "Next.js", "Editor"].join(" • ");
`

const CHRISTMAS_CODE = `// Feliz Natal! Aperte Ctrl+Enter (ou clique em Rodar)
const presentes = ["Lógica", "JS", "Deploy"];
const arvore = (altura) =>
  Array.from({ length: altura }, (_, i) =>
    " ".repeat(altura - i - 1) + "*".repeat(i * 2 + 1)
  ).join("\\n");

console.log(arvore(5));
return "Boas festas • " + presentes.join(", ");
`

const JS_KEYWORDS = new Set([
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'for',
  'while',
  'do',
  'switch',
  'case',
  'break',
  'continue',
  'async',
  'await',
  'try',
  'catch',
  'finally',
  'throw',
  'new',
  'typeof',
  'instanceof',
  'in',
  'of',
  'true',
  'false',
  'null',
  'undefined',
])

function detectDarkTheme(): boolean {
  if (typeof document === 'undefined') return true
  const root = document.documentElement
  const attrTheme = (root.getAttribute('data-theme') || root.dataset.theme || '').toLowerCase()
  if (attrTheme.includes('light')) return false
  if (attrTheme.includes('dark')) return true
  if (root.classList.contains('light')) return false
  if (root.classList.contains('dark')) return true
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true
}

function detectChristmasHoliday(): boolean {
  return isChristmasActive()
}

function formatValue(val: unknown): string {
  if (typeof val === 'string') return val
  if (typeof val === 'number' || typeof val === 'boolean' || val === null) return String(val)
  if (typeof val === 'undefined') return 'undefined'
  if (typeof val === 'function') return val.toString()
  try {
    return JSON.stringify(val, null, 2)
  } catch {
    return String(val)
  }
}

function renderHighlightedCode(source: string, isDark: boolean, isChristmas: boolean) {
  return source.split('\n').map((line, lineIdx) => {
    const commentIndex = line.indexOf('//')
    const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line
    const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : ''

    const tokenRegex =
      /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][A-Za-z0-9_$]*\b|[^\sA-Za-z0-9_$"'`]+|\s+)/g
    const tokens = codePart.match(tokenRegex) || []

    return (
      <div key={lineIdx} className="min-h-6 whitespace-pre-wrap break-words leading-6">
        {tokens.map((tok, tokIdx) => {
          if (/^\s+$/.test(tok)) {
            return <React.Fragment key={tokIdx}>{tok}</React.Fragment>
          }

          if (
            (tok.startsWith('"') && tok.endsWith('"')) ||
            (tok.startsWith("'") && tok.endsWith("'")) ||
            (tok.startsWith('`') && tok.endsWith('`'))
          ) {
            return (
              <span
                key={tokIdx}
                className={
                  isChristmas
                    ? 'text-[var(--syntax-string)]'
                    : isDark
                      ? 'text-[#ce9178]'
                      : 'text-amber-700'
                }
              >
                {tok}
              </span>
            )
          }

          if (/^\d+(?:\.\d+)?$/.test(tok)) {
            return (
              <span
                key={tokIdx}
                className={
                  isChristmas
                    ? 'text-[var(--syntax-number)]'
                    : isDark
                      ? 'text-[#b5cea8]'
                      : 'text-emerald-700'
                }
              >
                {tok}
              </span>
            )
          }

          if (JS_KEYWORDS.has(tok)) {
            return (
              <span
                key={tokIdx}
                className={
                  isChristmas
                    ? 'font-semibold text-[var(--accent)]'
                    : isDark
                      ? 'font-medium text-[#569cd6]'
                      : 'font-semibold text-sky-700'
                }
              >
                {tok}
              </span>
            )
          }

          const nextTok = tokens[tokIdx + 1]
          if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(tok) && nextTok === '(') {
            return (
              <span
                key={tokIdx}
                className={
                  isChristmas
                    ? 'font-medium text-[var(--syntax-fn)]'
                    : isDark
                      ? 'text-[#dcdcaa]'
                      : 'font-medium text-violet-700'
                }
              >
                {tok}
              </span>
            )
          }

          if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(tok)) {
            return (
              <span key={tokIdx} className={isDark ? 'text-[#9cdcfe]' : 'text-slate-900'}>
                {tok}
              </span>
            )
          }

          return (
            <span key={tokIdx} className={isDark ? 'text-[#d4d4d4]' : 'text-slate-600'}>
              {tok}
            </span>
          )
        })}

        {commentPart && (
          <span
            className={
              isChristmas
                ? 'italic text-[var(--success)]/85'
                : isDark
                  ? 'italic text-[#6a9955]'
                  : 'italic text-emerald-800/75'
            }
          >
            {commentPart}
          </span>
        )}
      </div>
    )
  })
}

export function CodeTerminal() {
  const [isDark, setIsDark] = useState(true)
  const [isChristmas, setIsChristmas] = useState(false)
  const [hasEditedCode, setHasEditedCode] = useState(false)
  const [code, setCode] = useState(INITIAL_CODE)
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 'init',
      type: 'info',
      text: 'Ctrl+Enter para rodar · comandos: run, clear, help',
    },
  ])
  const [cmdInput, setCmdInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState<string[]>([])
  const [histIndex, setHistIndex] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<'console' | 'problems'>('console')
  const [problemCount, setProblemCount] = useState(0)

  const editorRef = useRef<HTMLTextAreaElement>(null)
  const highlightRef = useRef<HTMLDivElement>(null)
  const gutterRef = useRef<HTMLDivElement>(null)
  const cmdInputRef = useRef<HTMLInputElement>(null)
  const logsEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const syncAppearance = () => {
      const dark = detectDarkTheme()
      const christmas = detectChristmasHoliday()
      setIsDark(dark)
      setIsChristmas((prev) => {
        if (prev !== christmas && !hasEditedCode) {
          setCode(christmas ? CHRISTMAS_CODE : INITIAL_CODE)
        }
        return christmas
      })
    }

    syncAppearance()

    const observer = new MutationObserver(syncAppearance)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme', 'data-holiday'],
    })

    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    mq?.addEventListener?.('change', syncAppearance)

    return () => {
      observer.disconnect()
      mq?.removeEventListener?.('change', syncAppearance)
    }
  }, [hasEditedCode])

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  const syncScroll = () => {
    const el = editorRef.current
    if (!el) return
    if (highlightRef.current) {
      highlightRef.current.scrollTop = el.scrollTop
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = el.scrollTop
    }
  }

  const appendLog = (type: LogType, text: string) => {
    setLogs((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, type, text },
    ])
  }

  const evaluateJs = async (source: string) => {
    const trimmed = source.trim()
    if (!trimmed) return

    const captured: { type: LogType; text: string }[] = []
    const customConsole = {
      log: (...args: unknown[]) =>
        captured.push({ type: 'out', text: args.map(formatValue).join(' ') }),
      info: (...args: unknown[]) =>
        captured.push({ type: 'info', text: args.map(formatValue).join(' ') }),
      warn: (...args: unknown[]) =>
        captured.push({ type: 'warn', text: args.map(formatValue).join(' ') }),
      error: (...args: unknown[]) =>
        captured.push({ type: 'err', text: args.map(formatValue).join(' ') }),
    }

    try {
      const hasReturnOrStatement =
        /\breturn\b/.test(trimmed) ||
        trimmed.includes('\n') ||
        /\b(const|let|var|function|if|for|while)\b/.test(trimmed)

      const body = hasReturnOrStatement
        ? `
          "use strict";
          return (async function () {
            ${trimmed}
          }).call(this);
        `
        : `
          "use strict";
          return (async function () {
            return (${trimmed});
          }).call(this);
        `

      const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor as new (
        ...args: string[]
      ) => (...fnArgs: unknown[]) => Promise<unknown>

      const fn = new AsyncFunction('console', body)
      const result = await fn(customConsole)

      for (const item of captured) {
        appendLog(item.type, item.text)
      }

      if (typeof result !== 'undefined') {
        appendLog('out', `← ${formatValue(result)}`)
      } else if (captured.length === 0) {
        appendLog('out', '← undefined')
      }

      setProblemCount(0)
    } catch (err) {
      for (const item of captured) {
        appendLog(item.type, item.text)
      }
      const msg = err instanceof Error ? `${err.name}: ${err.message}` : String(err)
      appendLog('err', msg)
      setProblemCount(1)
      setActiveTab('problems')
    }
  }

  const handleRunEditor = async () => {
    setActiveTab('console')
    appendLog('cmd', 'run script.js')
    await evaluateJs(code)
  }

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      void handleRunEditor()
      return
    }

    if (e.key === 'Tab') {
      e.preventDefault()
      const start = e.currentTarget.selectionStart
      const end = e.currentTarget.selectionEnd
      const nextValue = `${code.slice(0, start)}  ${code.slice(end)}`
      setHasEditedCode(true)
      setCode(nextValue)
      requestAnimationFrame(() => {
        if (!editorRef.current) return
        editorRef.current.selectionStart = start + 2
        editorRef.current.selectionEnd = start + 2
      })
    }
  }

  const handleTerminalCommand = async (raw: string) => {
    const trimmed = raw.trim()
    if (!trimmed) return

    appendLog('cmd', raw)
    setCmdHistory((prev) => [...prev, raw])
    setHistIndex(null)

    const lower = trimmed.toLowerCase()

    if (lower === 'clear') {
      setLogs([])
      setProblemCount(0)
      return
    }

    if (lower === 'run') {
      await handleRunEditor()
      return
    }

    if (lower === 'help') {
      appendLog(
        'info',
        ['run  roda script.js', 'clear  limpa', 'JS  avalia expressão'].join('\n')
      )
      return
    }

    await evaluateJs(trimmed)
  }

  const handleCmdSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const current = cmdInput
    setCmdInput('')
    await handleTerminalCommand(current)
  }

  const handleCmdKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!cmdHistory.length) return
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = histIndex === null ? cmdHistory.length - 1 : Math.max(0, histIndex - 1)
      setHistIndex(next)
      setCmdInput(cmdHistory[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIndex === null) return
      const next = histIndex + 1
      if (next >= cmdHistory.length) {
        setHistIndex(null)
        setCmdInput('')
      } else {
        setHistIndex(next)
        setCmdInput(cmdHistory[next])
      }
    }
  }

  const lineCount = code.split('\n').length

  return (
    <div
      className={`flex min-h-[calc(100dvh-64px)] w-full flex-col font-mono text-sm transition-colors lg:h-[calc(100dvh-64px)] lg:overflow-hidden ${
        isDark ? 'bg-[#1e1e1e] text-[#d4d4d4]' : 'bg-[#f8fafc] text-slate-800'
      }`}
    >
      <div
        className={`flex min-h-10 shrink-0 flex-wrap items-center justify-between gap-2 border-b px-2.5 py-1.5 text-xs sm:px-3 ${
          isDark ? 'border-[#2d2d2d] bg-[#252526]' : 'border-slate-200 bg-white'
        }`}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={`rounded px-2.5 py-1 font-medium ${
              isChristmas
                ? 'border-t-2 border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]'
                : isDark
                  ? 'border-t-2 border-sky-400 bg-[#1e1e1e] text-sky-400'
                  : 'border-t-2 border-sky-600 bg-slate-100 text-sky-700'
            }`}
          >
            {isChristmas ? '🎄 script.js' : 'script.js'}
          </span>
          <span className={`hidden sm:inline ${isDark ? 'text-zinc-500' : 'text-slate-400'}`}>
            Ctrl+Enter
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => void handleRunEditor()}
            className="cursor-pointer rounded bg-[var(--success)] px-2.5 py-1 text-xs font-semibold text-white hover:opacity-90 sm:px-3"
          >
            ▶ Rodar
          </button>
          <button
            type="button"
            onClick={() => {
              setHasEditedCode(true)
              setCode('')
            }}
            className={`cursor-pointer rounded border px-2 py-1 text-xs sm:px-2.5 ${
              isDark
                ? 'border-[#3c3c3c] bg-[#2d2d2d] text-zinc-300 hover:bg-[#383838]'
                : 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Limpar
          </button>
        </div>
      </div>

      <div className="flex min-h-[250px] flex-1 overflow-hidden">
        <div
          ref={gutterRef}
          aria-hidden="true"
          className={`w-10 shrink-0 select-none overflow-hidden border-r py-3 pr-2 text-right text-xs leading-6 sm:w-12 sm:pr-3 ${
            isDark
              ? 'border-[#2b2b2b] bg-[#1e1e1e] text-[#6e7681]'
              : 'border-slate-200 bg-slate-100/80 text-slate-400'
          }`}
        >
          {Array.from({ length: lineCount }, (_, idx) => (
            <div key={idx} className="leading-6">
              {idx + 1}
            </div>
          ))}
        </div>

        <div
          className={`relative min-h-0 min-w-0 flex-1 overflow-hidden ${
            isDark ? 'bg-[#1e1e1e]' : 'bg-white'
          }`}
        >
          <div
            ref={highlightRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden px-3 py-3 text-[13px] leading-6 sm:px-4"
          >
            {renderHighlightedCode(code, isDark, isChristmas)}
          </div>

          <textarea
            ref={editorRef}
            value={code}
            onChange={(e) => {
              setHasEditedCode(true)
              setCode(e.target.value)
            }}
            onScroll={syncScroll}
            onKeyDown={handleEditorKeyDown}
            spellCheck={false}
            wrap="soft"
            aria-label="Editor de código"
            className={`relative z-10 h-full w-full resize-none overflow-x-hidden overflow-y-auto whitespace-pre-wrap break-words bg-transparent px-3 py-3 text-[13px] leading-6 text-transparent focus:outline-none sm:px-4 ${
              isDark
                ? 'caret-[var(--accent)] selection:bg-[var(--accent)]/25'
                : 'caret-[var(--accent)] selection:bg-[var(--accent)]/20'
            }`}
          />
        </div>
      </div>

      <section
        aria-label="Saída"
        onClick={() => cmdInputRef.current?.focus()}
        className={`flex h-[34dvh] min-h-[175px] shrink-0 flex-col border-t pb-12 lg:h-[40%] lg:min-h-[210px] lg:pb-0 ${
          isDark ? 'border-[#333333] bg-[#181818]' : 'border-slate-200 bg-[#f1f5f9]'
        }`}
      >
        <div
          className={`flex h-9 shrink-0 items-center justify-between border-b px-2.5 text-xs sm:px-3 ${
            isDark ? 'border-[#2b2b2b] bg-[#1f1f1f]' : 'border-slate-200 bg-white'
          }`}
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setActiveTab('console')
              }}
              className={`cursor-pointer py-2 text-[11px] uppercase tracking-wider sm:text-xs ${
                activeTab === 'console'
                  ? isDark
                    ? 'border-b border-[var(--accent)] font-semibold text-white'
                    : 'border-b border-[var(--accent)] font-semibold text-slate-900'
                  : isDark
                    ? 'text-zinc-400 hover:text-zinc-200'
                    : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Console
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setActiveTab('problems')
              }}
              className={`flex cursor-pointer items-center gap-1.5 py-2 text-[11px] uppercase tracking-wider sm:text-xs ${
                activeTab === 'problems'
                  ? isDark
                    ? 'border-b border-[var(--accent)] font-semibold text-white'
                    : 'border-b border-[var(--accent)] font-semibold text-slate-900'
                  : isDark
                    ? 'text-zinc-400 hover:text-zinc-200'
                    : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Problemas</span>
              {problemCount > 0 && (
                <span className="rounded-full bg-rose-500/20 px-1.5 text-[10px] text-rose-400">
                  {problemCount}
                </span>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLogs([])
              setProblemCount(0)
            }}
            className={`cursor-pointer rounded px-2 py-0.5 text-xs ${
              isDark
                ? 'text-zinc-400 hover:bg-[#2d2d2d] hover:text-zinc-200'
                : 'text-slate-500 hover:bg-slate-200 hover:text-slate-800'
            }`}
          >
            clear
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-3 py-2.5 text-[13px] sm:px-4">
          {activeTab === 'problems' ? (
            problemCount === 0 ? (
              <div className={isDark ? 'text-zinc-500' : 'text-slate-500'}>
                Sem erros.
              </div>
            ) : (
              logs
                .filter((l) => l.type === 'err')
                .map((errLine) => (
                  <div
                    key={errLine.id}
                    className={`whitespace-pre-wrap break-words ${
                      isDark ? 'text-rose-400' : 'text-rose-600'
                    }`}
                  >
                    {errLine.text}
                  </div>
                ))
            )
          ) : logs.length === 0 ? (
            <div className={isDark ? 'text-zinc-600' : 'text-slate-400'}>
              Vazio.
            </div>
          ) : (
            logs.map((entry) => {
              if (entry.type === 'cmd') {
                return (
                  <div key={entry.id} className="whitespace-pre-wrap break-words">
                    <span className="mr-2 select-none font-semibold text-[var(--success)]">
                      $&gt;
                    </span>
                    <span className="text-[var(--accent)]">{entry.text}</span>
                  </div>
                )
              }
              if (entry.type === 'err') {
                return (
                  <div
                    key={entry.id}
                    className={`whitespace-pre-wrap break-words ${
                      isDark ? 'text-rose-400' : 'text-rose-600'
                    }`}
                  >
                    {entry.text}
                  </div>
                )
              }
              if (entry.type === 'warn') {
                return (
                  <div
                    key={entry.id}
                    className={`whitespace-pre-wrap break-words ${
                      isDark ? 'text-amber-300' : 'text-amber-700'
                    }`}
                  >
                    {entry.text}
                  </div>
                )
              }
              if (entry.type === 'info') {
                return (
                  <div
                    key={entry.id}
                    className="whitespace-pre-wrap break-words text-[var(--accent)]"
                  >
                    {entry.text}
                  </div>
                )
              }
              return (
                <div
                  key={entry.id}
                  className={`whitespace-pre-wrap break-words ${
                    isDark ? 'text-zinc-200' : 'text-slate-800'
                  }`}
                >
                  {entry.text}
                </div>
              )
            })
          )}
          <div ref={logsEndRef} />
        </div>

        <form
          onSubmit={handleCmdSubmit}
          onClick={(e) => e.stopPropagation()}
          className={`flex shrink-0 items-center gap-2 border-t px-3 py-2 sm:px-4 ${
            isDark ? 'border-[#2a2a2a] bg-[#181818]' : 'border-slate-200 bg-white'
          }`}
        >
          <span className="select-none font-semibold text-[var(--success)]">$&gt;</span>
          <input
            ref={cmdInputRef}
            type="text"
            value={cmdInput}
            onChange={(e) => setCmdInput(e.target.value)}
            onKeyDown={handleCmdKeyDown}
            placeholder="run, clear, help ou JS..."
            autoComplete="off"
            spellCheck={false}
            className={`min-w-0 w-full bg-transparent text-[13px] focus:outline-none ${
              isDark
                ? 'text-zinc-100 placeholder-zinc-600'
                : 'text-slate-900 placeholder-slate-400'
            }`}
          />
        </form>
      </section>
    </div>
  )
}
