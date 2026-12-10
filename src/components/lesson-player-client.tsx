'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'
import { LESSONS, type Lesson, type LessonSection } from '@/lib/lessons'

const LESSONS_STORAGE_KEY = 'codelab_joao_aulas_concluidas_v1'
const DRAFTS_STORAGE_KEY = 'codelab_joao_rascunhos_desafios_v1'

interface LessonPlayerClientProps {
  lesson: Lesson
}

function readLocalCompletedLessons(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(LESSONS_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is string => typeof item === 'string')
  } catch {
    return []
  }
}

function writeLocalCompletedLessons(lessonIds: string[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(LESSONS_STORAGE_KEY, JSON.stringify(Array.from(new Set(lessonIds))))
  } catch {
    // Ignora erro de acesso ao localStorage
  }
}

function readLocalDrafts(): Record<string, string> {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(DRAFTS_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    const clean: Record<string, string> = {}
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === 'string') {
        clean[key] = value
      }
    }
    return clean
  } catch {
    return {}
  }
}

function writeLocalDrafts(drafts: Record<string, string>): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(drafts))
  } catch {
    // Ignora erro de acesso ao localStorage
  }
}

function renderFormattedBody(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-[var(--fg)]">
          {part.slice(2, -2)}
        </strong>
      )
    }

    return <span key={index}>{part}</span>
  })
}

function getSectionMeta(kind?: LessonSection['kind']) {
  switch (kind) {
    case 'challenge':
      return {
        badge: 'Desafio',
        cardClass: 'border-amber-500/45 bg-amber-500/10',
        badgeClass: 'border-amber-500/45 bg-amber-500/15 text-[var(--fg)]',
      }
    case 'quiz':
      return {
        badge: 'Quiz Rápido',
        cardClass: 'border-violet-500/45 bg-violet-500/10',
        badgeClass: 'border-violet-500/45 bg-violet-500/15 text-[var(--fg)]',
      }
    case 'fill':
      return {
        badge: 'Completar',
        cardClass: 'border-emerald-500/45 bg-emerald-500/10',
        badgeClass: 'border-emerald-500/45 bg-emerald-500/15 text-[var(--fg)]',
      }
    case 'hangman':
      return {
        badge: 'Forca',
        cardClass: 'border-cyan-500/45 bg-cyan-500/10',
        badgeClass: 'border-cyan-500/45 bg-cyan-500/15 text-[var(--fg)]',
      }
    case 'wordsearch':
      return {
        badge: 'Caça-Palavra',
        cardClass: 'border-fuchsia-500/45 bg-fuchsia-500/10',
        badgeClass: 'border-fuchsia-500/45 bg-fuchsia-500/15 text-[var(--fg)]',
      }
    case 'order':
      return {
        badge: 'Ordenar Passos',
        cardClass: 'border-indigo-500/45 bg-indigo-500/10',
        badgeClass: 'border-indigo-500/45 bg-indigo-500/15 text-[var(--fg)]',
      }
    case 'bug':
      return {
        badge: 'Caça ao Bug',
        cardClass: 'border-orange-500/45 bg-orange-500/10',
        badgeClass: 'border-orange-500/45 bg-orange-500/15 text-[var(--fg)]',
      }
    case 'blocks':
      return {
        badge: 'Blocos Conectáveis',
        cardClass: 'border-lime-500/45 bg-lime-500/10',
        badgeClass: 'border-lime-500/45 bg-lime-500/15 text-[var(--fg)]',
      }
    case 'match':
      return {
        badge: 'Ligar Pares',
        cardClass: 'border-teal-500/45 bg-teal-500/10',
        badgeClass: 'border-teal-500/45 bg-teal-500/15 text-[var(--fg)]',
      }
    case 'predict':
      return {
        badge: 'Prever Saída',
        cardClass: 'border-amber-500/45 bg-amber-500/10',
        badgeClass: 'border-amber-500/45 bg-amber-500/15 text-[var(--fg)]',
      }
    case 'tf':
      return {
        badge: 'Verdadeiro ou Falso',
        cardClass: 'border-sky-500/45 bg-sky-500/10',
        badgeClass: 'border-sky-500/45 bg-sky-500/15 text-[var(--fg)]',
      }
    case 'chips':
      return {
        badge: 'Fichas',
        cardClass: 'border-emerald-500/45 bg-emerald-500/10',
        badgeClass: 'border-emerald-500/45 bg-emerald-500/15 text-[var(--fg)]',
      }
    case 'pitfall':
      return {
        badge: 'Atenção',
        cardClass: 'border-rose-500/45 bg-rose-500/10',
        badgeClass: 'border-rose-500/45 bg-rose-500/15 text-[var(--fg)]',
      }
    case 'trace':
      return {
        badge: 'Passo a Passo',
        cardClass: 'border-sky-500/45 bg-sky-500/10',
        badgeClass: 'border-sky-500/45 bg-sky-500/15 text-[var(--fg)]',
      }
    case 'code':
      return {
        badge: 'Terminal',
        cardClass: 'border-[var(--accent)]/40 bg-[var(--bg)]/75',
        badgeClass: 'border-[var(--accent)]/40 bg-[var(--accent)]/12 text-[var(--accent)]',
      }
    default:
      return {
        badge: null,
        cardClass: 'border-[var(--border)] bg-[var(--bg)]/65',
        badgeClass: '',
      }
  }
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

const DEFAULT_WORDSEARCH_GRID = [
  ['O', 'R', 'D', 'E', 'M', 'A', 'N', 'O'],
  ['N', 'P', 'A', 'S', 'S', 'O', 'D', 'R'],
  ['O', 'L', 'R', 'J', 'H', 'G', 'E', 'D'],
  ['D', 'E', 'D', 'O', 'W', 'Q', 'D', 'E'],
  ['E', 'T', 'R', 'M', 'U', 'I', 'O', 'M'],
  ['M', 'A', 'P', 'A', 'S', 'S', 'O', 'N'],
  ['S', 'O', 'L', 'N', 'O', 'D', 'E', 'Z'],
  ['R', 'E', 'V', 'E', 'R', 'S', 'O', 'W'],
]

const WORDSEARCH_DIRECTIONS: Array<[number, number]> = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
]

function buildHardWordSearchGrid(targets: string[], size = 8): string[][] {
  const board: Array<Array<string | null>> = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => null)
  )

  const sortedWords = [...targets]
    .map((w) => w.toUpperCase().replace(/[^A-Z]/g, ''))
    .filter((w) => w.length > 0 && w.length <= size)
    .sort((a, b) => b.length - a.length)

  for (const word of sortedWords) {
    let placed = false
    for (let attempt = 0; attempt < 160 && !placed; attempt++) {
      const [dr, dc] =
        WORDSEARCH_DIRECTIONS[Math.floor(Math.random() * WORDSEARCH_DIRECTIONS.length)]
      const endR = Math.floor(Math.random() * size)
      const endC = Math.floor(Math.random() * size)
      const startR = endR - dr * (word.length - 1)
      const startC = endC - dc * (word.length - 1)

      if (startR < 0 || startR >= size || startC < 0 || startC >= size) continue

      let canPlace = true
      for (let i = 0; i < word.length; i++) {
        const r = startR + dr * i
        const c = startC + dc * i
        const existing = board[r][c]
        if (existing !== null && existing !== word[i]) {
          canPlace = false
          break
        }
      }

      if (canPlace) {
        for (let i = 0; i < word.length; i++) {
          board[startR + dr * i][startC + dc * i] = word[i]
        }
        placed = true
      }
    }
  }

  const decoyPool = Array.from(
    new Set(
      ('' + sortedWords.join('') + 'ORDEMPASSOALGORITMOSOMARESTONODE')
        .toUpperCase()
        .split('')
        .filter((ch) => /[A-Z]/.test(ch))
    )
  )

  return board.map((row) =>
    row.map((cell) => {
      if (cell) return cell
      if (decoyPool.length > 0 && Math.random() < 0.72) {
        return decoyPool[Math.floor(Math.random() * decoyPool.length)]
      }
      return ALPHABET[Math.floor(Math.random() * ALPHABET.length)]
    })
  )
}

function WordSearchWidget({
  grid,
  targets,
  onSolvedChange,
}: {
  grid?: string[][]
  targets?: string[]
  onSolvedChange: (solved: boolean) => void
}) {
  const baseGrid =
    Array.isArray(grid) && grid.length > 0 && Array.isArray(grid[0]) && grid[0].length > 0
      ? grid
      : DEFAULT_WORDSEARCH_GRID
  const safeTargets =
    Array.isArray(targets) && targets.length > 0 ? targets : ['ORDEM', 'PASSO', 'NODE']

  const [hardMode, setHardMode] = useState(false)
  const [activeGrid, setActiveGrid] = useState<string[][]>(baseGrid)
  const [selected, setSelected] = useState<string[]>([])
  const [foundWords, setFoundWords] = useState<string[]>([])

  useEffect(() => {
    setHardMode(false)
    setActiveGrid(baseGrid)
    setSelected([])
    setFoundWords([])
  }, [grid, targets])

  function evaluateWords(selectedKeys: string[], currentGrid = activeGrid) {
    const coords = new Set(selectedKeys)
    const rows = currentGrid.length
    const cols = currentGrid[0]?.length ?? 0
    const matched: string[] = []

    for (const rawWord of safeTargets) {
      const word = rawWord.toUpperCase()
      let found = false

      for (let r = 0; r < rows && !found; r++) {
        for (let c = 0; c < cols && !found; c++) {
          for (const [dr, dc] of WORDSEARCH_DIRECTIONS) {
            const endR = r + dr * (word.length - 1)
            const endC = c + dc * (word.length - 1)
            if (endR < 0 || endR >= rows || endC < 0 || endC >= cols) continue

            let ok = true
            for (let i = 0; i < word.length; i++) {
              const rr = r + dr * i
              const cc = c + dc * i
              if (
                (currentGrid[rr]?.[cc] ?? '').toUpperCase() !== word[i] ||
                !coords.has(`${rr}-${cc}`)
              ) {
                ok = false
                break
              }
            }
            if (ok) {
              found = true
              break
            }
          }
        }
      }

      if (found) matched.push(rawWord)
    }

    setFoundWords(matched)
    onSolvedChange(matched.length === safeTargets.length)
  }

  function handleToggleCell(r: number, c: number) {
    const key = `${r}-${c}`
    const next = selected.includes(key)
      ? selected.filter((item) => item !== key)
      : [...selected, key]
    setSelected(next)
    evaluateWords(next)
  }

  function handleClear() {
    setSelected([])
    setFoundWords([])
    onSolvedChange(false)
  }

  function handleToggleHardMode() {
    const nextHard = !hardMode
    const nextGrid = nextHard
      ? buildHardWordSearchGrid(safeTargets, Math.max(8, baseGrid.length))
      : baseGrid
    setHardMode(nextHard)
    setActiveGrid(nextGrid)
    setSelected([])
    setFoundWords([])
    onSolvedChange(false)
  }

  const colCount = activeGrid[0]?.length ?? 8

  return (
    <div className="mt-4 min-w-0 space-y-3 rounded-xl border border-fuchsia-500/35 bg-[var(--bg)]/80 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-[var(--fg-muted)]">Palavras:</span>
          {safeTargets.map((word) => {
            const done = foundWords.includes(word)
            return (
              <span
                key={word}
                className={`rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold ${
                  done
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-[var(--fg)] line-through'
                    : 'border-fuchsia-500/45 bg-fuchsia-500/12 text-[var(--fg)]'
                }`}
              >
                {word}
              </span>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleHardMode}
            className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold ${
              hardMode
                ? 'border-rose-500/60 bg-rose-500/15 text-[var(--fg)]'
                : 'border-fuchsia-500/50 bg-fuchsia-500/12 text-[var(--fg)] hover:bg-fuchsia-500/20'
            }`}
          >
            {hardMode ? '🔥 Modo Difícil: ON (Embaralhar)' : '🔥 Modo Difícil'}
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--fg)] hover:border-fuchsia-500/60"
          >
            Limpar
          </button>
        </div>
      </div>

      <p className="font-mono text-[11px] text-[var(--fg-muted)]">
        Vale horizontal, vertical, diagonal e ao contrário.
      </p>

      <div
        className="grid w-full max-w-[360px] gap-1 sm:max-w-[400px] sm:gap-1.5"
        style={{ gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))` }}
      >
        {activeGrid.map((row, r) =>
          row.map((letter, c) => {
            const key = `${r}-${c}`
            const active = selected.includes(key)
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleToggleCell(r, c)}
                className={`flex aspect-square w-full min-w-0 cursor-pointer items-center justify-center rounded-md border font-mono text-xs font-bold sm:rounded-lg sm:text-sm ${
                  active
                    ? 'border-fuchsia-500 bg-fuchsia-500/25 text-[var(--fg)]'
                    : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] hover:border-fuchsia-500/60'
                }`}
              >
                {letter}
              </button>
            )
          })
        )}
      </div>

      {foundWords.length === safeTargets.length && (
        <p className="font-mono text-xs font-semibold text-[var(--success)]">
          Mandou bem! Você encontrou todas as palavras.
        </p>
      )}
    </div>
  )
}

function InteractiveSectionBlock({
  section,
  sectionKey,
  draftValue,
  onDraftChange,
  onClearDraft,
  onActivityDone,
}: {
  section: LessonSection
  sectionKey: string
  draftValue: string
  onDraftChange: (key: string, val: string) => void
  onClearDraft: (key: string) => void
  onActivityDone: (key: string, done: boolean) => void
}) {
  const [selectedQuiz, setSelectedQuiz] = useState<number | null>(null)
  const [fillInput, setFillInput] = useState('')
  const [fillChecked, setFillChecked] = useState<boolean | null>(null)
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])
  const [orderedSteps, setOrderedSteps] = useState<string[]>([])
  const [orderFeedback, setOrderFeedback] = useState<string | null>(null)
  const [pickedBugLine, setPickedBugLine] = useState<number | null>(null)
  const [simulatedLines, setSimulatedLines] = useState<string[] | null>(null)
  const [revealedHints, setRevealedHints] = useState<number>(0)
  const [connectedBlocks, setConnectedBlocks] = useState<string[]>([])
  const [blocksFeedback, setBlocksFeedback] = useState<string | null>(null)
  const [pickedLeft, setPickedLeft] = useState<string | null>(null)
  const [matchedLefts, setMatchedLefts] = useState<string[]>([])
  const [matchError, setMatchError] = useState<string | null>(null)
  const [selectedPredict, setSelectedPredict] = useState<number | null>(null)
  const [selectedTf, setSelectedTf] = useState<boolean | null>(null)
  const [pickedChip, setPickedChip] = useState<string | null>(null)

  useEffect(() => {
    setSelectedQuiz(null)
    setFillInput('')
    setFillChecked(null)
    setGuessedLetters([])
    setOrderedSteps(section.order?.steps ? [...section.order.steps] : [])
    setOrderFeedback(null)
    setPickedBugLine(null)
    setSimulatedLines(null)
    setRevealedHints(0)
    setConnectedBlocks([])
    setBlocksFeedback(null)
    setPickedLeft(null)
    setMatchedLefts([])
    setMatchError(null)
    setSelectedPredict(null)
    setSelectedTf(null)
    setPickedChip(null)
  }, [sectionKey, section.order?.steps])

  const hintsList = Array.isArray(section.hints) ? section.hints : []
  const previewLines = Array.isArray(section.consolePreview) ? section.consolePreview : []

  function moveStep(index: number, delta: -1 | 1) {
    const target = index + delta
    if (target < 0 || target >= orderedSteps.length) return
    const copy = [...orderedSteps]
    const temp = copy[index]
    copy[index] = copy[target]
    copy[target] = temp
    setOrderedSteps(copy)
    setOrderFeedback(null)
  }

  function checkOrder() {
    const expected = [...orderedSteps].sort((a, b) => {
      const numA = parseInt(a, 10)
      const numB = parseInt(b, 10)
      if (!Number.isNaN(numA) && !Number.isNaN(numB)) return numA - numB
      return 0
    })
    const isCorrect =
      orderedSteps.length > 0 &&
      orderedSteps.every((step, i) => step === expected[i])
    setOrderFeedback(
      isCorrect
        ? 'Ordem perfeita! O fluxo faz todo sentido.'
        : 'Ainda não está na ordem certa — tente ajustar com ↑ e ↓.'
    )
    onActivityDone(sectionKey, isCorrect)
  }

  function handleAddBlock(block: string) {
    if (connectedBlocks.includes(block)) return
    const next = [...connectedBlocks, block]
    setConnectedBlocks(next)
    setBlocksFeedback(null)
  }

  function handleCheckBlocks() {
    if (!section.blocks) return
    const target = section.blocks.correctSequence
    const ok =
      connectedBlocks.length === target.length &&
      connectedBlocks.every((b, idx) => b === target[idx])
    setBlocksFeedback(
      ok
        ? `Blocos encaixados! Resultado: ${section.blocks.jsPreview}`
        : 'Quase! Limpe os blocos e tente encaixar na sequência certa.'
    )
    onActivityDone(sectionKey, ok)
  }

  function handlePickRight(rightText: string) {
    if (!section.match || !pickedLeft) return
    const pair = section.match.pairs.find((p) => p.left === pickedLeft)
    if (pair && pair.right === rightText) {
      const nextMatched = Array.from(new Set([...matchedLefts, pickedLeft]))
      setMatchedLefts(nextMatched)
      setPickedLeft(null)
      setMatchError(null)
      if (nextMatched.length === section.match.pairs.length) {
        onActivityDone(sectionKey, true)
      }
    } else {
      setMatchError('Esse par não combina — tente outro.')
      setPickedLeft(null)
    }
  }

  return (
    <>
      {previewLines.length > 0 && (
        <div className="mt-3 space-y-2">
          <button
            type="button"
            onClick={() => {
              setSimulatedLines((prev) => (prev ? null : previewLines))
              onActivityDone(`${sectionKey}:sim`, true)
            }}
            className="cursor-pointer rounded-lg border border-[var(--accent)]/45 bg-[var(--accent)]/12 px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)]/20"
          >
            {simulatedLines ? 'Esconder simulação do terminal' : '▶ Simular saída no terminal'}
          </button>

          {simulatedLines && (
            <div className="rounded-xl border border-emerald-500/40 bg-[var(--bg-elevated)] p-3 font-mono text-xs text-[var(--fg)]">
              <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--success)]">
                Saída simulada
              </div>
              {simulatedLines.map((line, i) => (
                <div key={i}>&gt; {line}</div>
              ))}
            </div>
          )}
        </div>
      )}

      {section.kind === 'predict' && section.predict && (
        <div className="mt-4 space-y-3 rounded-xl border border-amber-500/35 bg-[var(--bg)]/75 p-3.5">
          <pre className="w-full overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-3 font-mono text-xs leading-6 text-[var(--fg)]">
            <code>{section.predict.snippet}</code>
          </pre>

          <div className="flex flex-wrap gap-2">
            {section.predict.options.map((opt, idx) => {
              const isPicked = selectedPredict === idx
              const isRight = idx === section.predict?.correctIndex
              let style =
                'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] hover:border-amber-500/70'
              if (selectedPredict !== null) {
                if (isRight) {
                  style = 'border-emerald-500 bg-emerald-500/15 text-[var(--fg)]'
                } else if (isPicked) {
                  style = 'border-rose-500 bg-rose-500/15 text-[var(--fg)]'
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSelectedPredict(idx)
                    onActivityDone(sectionKey, idx === section.predict?.correctIndex)
                  }}
                  className={`cursor-pointer rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold sm:text-sm ${style}`}
                >
                  {opt}
                </button>
              )
            })}
          </div>

          {selectedPredict !== null && (
            <p className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/85 px-3 py-2 text-xs text-[var(--fg-muted)]">
              {selectedPredict === section.predict.correctIndex
                ? 'Na mosca! '
                : 'Quase! '}
              {section.predict.explanation}
            </p>
          )}
        </div>
      )}

      {section.kind === 'tf' && section.tf && (
        <div className="mt-4 space-y-3 rounded-xl border border-sky-500/35 bg-[var(--bg)]/75 p-3.5">
          <p className="text-sm font-semibold text-[var(--fg)]">{section.tf.statement}</p>

          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Verdadeiro', val: true },
              { label: 'Falso', val: false },
            ].map((item) => {
              const isPicked = selectedTf === item.val
              const isRight = item.val === section.tf?.isTrue
              let style =
                'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] hover:border-sky-500/70'
              if (selectedTf !== null) {
                if (isRight) {
                  style = 'border-emerald-500 bg-emerald-500/15 text-[var(--fg)]'
                } else if (isPicked) {
                  style = 'border-rose-500 bg-rose-500/15 text-[var(--fg)]'
                }
              }
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setSelectedTf(item.val)
                    onActivityDone(sectionKey, item.val === section.tf?.isTrue)
                  }}
                  className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-semibold sm:text-sm ${style}`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          {selectedTf !== null && (
            <p className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/85 px-3 py-2 text-xs text-[var(--fg-muted)]">
              {selectedTf === section.tf.isTrue ? 'Acertou! ' : 'Ops! '}
              {section.tf.explanation}
            </p>
          )}
        </div>
      )}

      {section.kind === 'chips' && section.chips && (
        <div className="mt-4 space-y-3 rounded-xl border border-emerald-500/35 bg-[var(--bg)]/75 p-3.5">
          <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2 font-mono text-xs text-[var(--fg)] sm:text-sm">
            {section.chips.promptBefore && <span>{section.chips.promptBefore}</span>}
            <span className="rounded-md border border-emerald-500/50 bg-emerald-500/15 px-2.5 py-0.5 font-bold">
              {pickedChip ?? '___'}
            </span>
            {section.chips.promptAfter && <span>{section.chips.promptAfter}</span>}
          </div>

          <div className="flex flex-wrap gap-2">
            {section.chips.choices.map((chip) => {
              const active = pickedChip === chip
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setPickedChip(chip)
                    onActivityDone(
                      sectionKey,
                      chip.toLowerCase() === section.chips!.answer.toLowerCase()
                    )
                  }}
                  className={`cursor-pointer rounded-xl border px-3.5 py-1.5 font-mono text-xs font-semibold sm:text-sm ${
                    active
                      ? 'border-emerald-500 bg-emerald-500/25 text-[var(--fg)]'
                      : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] hover:border-emerald-500/60'
                  }`}
                >
                  {chip}
                </button>
              )
            })}
          </div>

          {pickedChip !== null && (
            <p className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/85 px-3 py-2 text-xs text-[var(--fg-muted)]">
              {pickedChip.toLowerCase() === section.chips.answer.toLowerCase()
                ? 'Ficha certa! '
                : `Tente outra ficha (resposta: ${section.chips.answer}). `}
              {section.chips.explanation}
            </p>
          )}
        </div>
      )}

      {section.kind === 'blocks' && section.blocks && (
        <div className="mt-4 space-y-3 rounded-xl border border-lime-500/35 bg-[var(--bg)]/75 p-3.5">
          <p className="text-xs font-medium text-[var(--fg-muted)]">
            {section.blocks.instruction}
          </p>

          <div className="flex flex-wrap gap-2">
            {section.blocks.availableBlocks.map((block) => {
              const used = connectedBlocks.includes(block)
              return (
                <button
                  key={block}
                  type="button"
                  disabled={used}
                  onClick={() => handleAddBlock(block)}
                  className={`cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold disabled:cursor-default disabled:opacity-45 sm:text-sm ${
                    used
                      ? 'border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)]'
                      : 'border-lime-500/50 bg-lime-500/15 text-[var(--fg)] hover:bg-lime-500/25'
                  }`}
                >
                  + {block}
                </button>
              )
            })}
          </div>

          <div className="min-h-[46px] rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg-elevated)] p-2.5">
            <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
              Trilha conectada
            </div>
            {connectedBlocks.length === 0 ? (
              <p className="font-mono text-xs text-[var(--fg-muted)]">
                Clique nos blocos acima para encaixar aqui...
              </p>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5">
                {connectedBlocks.map((block, idx) => (
                  <span
                    key={`${block}-${idx}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-lime-500/50 bg-lime-500/15 px-2.5 py-1 font-mono text-xs font-bold text-[var(--fg)]"
                  >
                    {idx > 0 && <span className="text-[var(--fg-muted)]">→</span>}
                    <span>{block}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCheckBlocks}
              className="cursor-pointer rounded-lg border border-lime-500/50 bg-lime-500/15 px-3.5 py-1.5 text-xs font-semibold text-[var(--fg)] hover:bg-lime-500/25"
            >
              Conferir encaixe
            </button>
            {connectedBlocks.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setConnectedBlocks([])
                  setBlocksFeedback(null)
                  onActivityDone(sectionKey, false)
                }}
                className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]"
              >
                Limpar blocos
              </button>
            )}
          </div>

          {blocksFeedback && (
            <p className="text-xs font-medium text-[var(--fg)]">{blocksFeedback}</p>
          )}
        </div>
      )}

      {section.kind === 'match' && section.match && (
        <div className="mt-4 space-y-3 rounded-xl border border-teal-500/35 bg-[var(--bg)]/75 p-3.5">
          <p className="text-xs font-medium text-[var(--fg-muted)]">
            {section.match.instruction}
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              {section.match.pairs.map((pair) => {
                const done = matchedLefts.includes(pair.left)
                const active = pickedLeft === pair.left
                return (
                  <button
                    key={pair.left}
                    type="button"
                    disabled={done}
                    onClick={() => {
                      setPickedLeft(active ? null : pair.left)
                      setMatchError(null)
                    }}
                    className={`w-full cursor-pointer rounded-xl border px-3 py-2 text-left font-mono text-xs font-semibold disabled:cursor-default sm:text-sm ${
                      done
                        ? 'border-emerald-500/50 bg-emerald-500/15 text-[var(--fg)] opacity-75'
                        : active
                          ? 'border-teal-500 bg-teal-500/25 text-[var(--fg)]'
                          : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] hover:border-teal-500/60'
                    }`}
                  >
                    {done ? `✓ ${pair.left}` : pair.left}
                  </button>
                )
              })}
            </div>

            <div className="space-y-2">
              {section.match.pairs.map((pair) => {
                const done = matchedLefts.includes(pair.left)
                return (
                  <button
                    key={pair.right}
                    type="button"
                    disabled={done || !pickedLeft}
                    onClick={() => handlePickRight(pair.right)}
                    className={`w-full cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-medium disabled:cursor-default sm:text-sm ${
                      done
                        ? 'border-emerald-500/50 bg-emerald-500/15 text-[var(--fg)] opacity-75'
                        : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] hover:border-teal-500/60 disabled:opacity-55'
                    }`}
                  >
                    {pair.right}
                  </button>
                )
              })}
            </div>
          </div>

          {matchError && (
            <p className="text-xs font-medium text-rose-500">{matchError}</p>
          )}
          {matchedLefts.length === section.match.pairs.length && (
            <p className="font-mono text-xs font-semibold text-[var(--success)]">
              Tudo conectado! Você ligou todos os pares.
            </p>
          )}
        </div>
      )}

      {section.kind === 'order' && section.order && (
        <div className="mt-4 space-y-3 rounded-xl border border-indigo-500/35 bg-[var(--bg)]/75 p-3.5">
          <p className="text-xs font-medium text-[var(--fg-muted)]">{section.order.instruction}</p>
          <div className="space-y-2">
            {orderedSteps.map((step, i) => (
              <div
                key={`${step}-${i}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2 text-xs sm:text-sm"
              >
                <span className="font-mono text-[var(--fg)]">{step}</span>
                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    disabled={i === 0}
                    onClick={() => moveStep(i, -1)}
                    className="cursor-pointer rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-xs text-[var(--fg)] disabled:opacity-35"
                    aria-label="Mover para cima"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={i === orderedSteps.length - 1}
                    onClick={() => moveStep(i, 1)}
                    className="cursor-pointer rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-xs text-[var(--fg)] disabled:opacity-35"
                    aria-label="Mover para baixo"
                  >
                    ↓
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={checkOrder}
            className="cursor-pointer rounded-lg border border-indigo-500/50 bg-indigo-500/15 px-3.5 py-1.5 text-xs font-semibold text-[var(--fg)] hover:bg-indigo-500/25"
          >
            Conferir ordem
          </button>

          {orderFeedback && (
            <p className="text-xs font-medium text-[var(--fg-muted)]">{orderFeedback}</p>
          )}
        </div>
      )}

      {section.kind === 'bug' && section.bug && (
        <div className="mt-4 space-y-3 rounded-xl border border-orange-500/35 bg-[var(--bg)]/75 p-3.5">
          <p className="text-xs font-medium text-[var(--fg-muted)]">
            Clique na linha que tem o bug:
          </p>
          <div className="space-y-1.5 font-mono text-xs sm:text-sm">
            {section.bug.lines.map((line, i) => {
              const isPicked = pickedBugLine === i
              const isBug = i === section.bug?.bugLineIndex
              let cls =
                'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] hover:border-orange-500/70'
              if (pickedBugLine !== null) {
                if (isBug && isPicked) {
                  cls = 'border-emerald-500 bg-emerald-500/15 text-[var(--fg)]'
                } else if (isPicked) {
                  cls = 'border-rose-500 bg-rose-500/15 text-[var(--fg)]'
                }
              }
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setPickedBugLine(i)
                    onActivityDone(sectionKey, i === section.bug?.bugLineIndex)
                  }}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-left ${cls}`}
                >
                  <span className="text-[11px] text-[var(--fg-muted)]">{i + 1}</span>
                  <span>{line}</span>
                </button>
              )
            })}
          </div>
          {pickedBugLine !== null && (
            <p className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/85 px-3 py-2 text-xs text-[var(--fg-muted)]">
              {pickedBugLine === section.bug.bugLineIndex
                ? 'Bug encontrado! '
                : 'Essa linha está ok — tente outra. '}
              {section.bug.explanation}
            </p>
          )}
        </div>
      )}

      {section.kind === 'wordsearch' && (
        <WordSearchWidget
          grid={section.wordsearch?.grid}
          targets={section.wordsearch?.targets}
          onSolvedChange={(solved) => onActivityDone(sectionKey, solved)}
        />
      )}

      {section.kind === 'quiz' && section.quiz && (
        <div className="mt-4 space-y-3 rounded-xl border border-violet-500/35 bg-[var(--bg)]/75 p-3.5">
          <p className="text-sm font-semibold text-[var(--fg)]">{section.quiz.question}</p>
          <div className="space-y-2">
            {section.quiz.options.map((opt, i) => {
              const isPicked = selectedQuiz === i
              const isRight = i === section.quiz?.correctIndex
              let style =
                'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] hover:border-violet-500/70'
              if (selectedQuiz !== null) {
                if (isRight) {
                  style = 'border-emerald-500 bg-emerald-500/15 text-[var(--fg)]'
                } else if (isPicked) {
                  style = 'border-rose-500 bg-rose-500/15 text-[var(--fg)]'
                }
              }
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setSelectedQuiz(i)
                    onActivityDone(sectionKey, i === section.quiz?.correctIndex)
                  }}
                  className={`w-full cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium sm:text-sm ${style}`}
                >
                  {opt}
                </button>
              )
            })}
          </div>
          {selectedQuiz !== null && (
            <p className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/85 px-3 py-2 text-xs text-[var(--fg-muted)]">
              {selectedQuiz === section.quiz.correctIndex ? 'Acertou! ' : 'Quase: '}
              {section.quiz.explanation}
            </p>
          )}
        </div>
      )}

      {section.kind === 'fill' && section.fill && (
        <div className="mt-4 space-y-2.5 rounded-xl border border-emerald-500/35 bg-[var(--bg)]/75 p-3.5">
          <p className="text-xs text-[var(--fg-muted)]">Dica: {section.fill.hint}</p>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
            {section.fill.promptBefore && (
              <span className="text-[var(--fg)]">{section.fill.promptBefore}</span>
            )}
            <input
              type="text"
              value={fillInput}
              onChange={(e) => {
                setFillInput(e.target.value)
                setFillChecked(null)
              }}
              placeholder="digite aqui"
              className="w-32 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-[var(--fg)] focus:border-emerald-500 focus:outline-none"
            />
            {section.fill.promptAfter && (
              <span className="text-[var(--fg)]">{section.fill.promptAfter}</span>
            )}
            <button
              type="button"
              onClick={() => {
                const ok =
                  fillInput.trim().toLowerCase() === section.fill!.answer.toLowerCase()
                setFillChecked(ok)
                onActivityDone(sectionKey, ok)
              }}
              className="cursor-pointer rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-[var(--fg)] hover:bg-emerald-500/25"
            >
              Conferir
            </button>
          </div>
          {fillChecked !== null && (
            <p className="text-xs font-medium text-[var(--fg-muted)]">
              {fillChecked
                ? 'Mandou bem, resposta exata!'
                : `Tente de novo (resposta: ${section.fill.answer}).`}
            </p>
          )}
        </div>
      )}

      {section.kind === 'hangman' && section.hangman && (
        <div className="mt-4 space-y-3 rounded-xl border border-cyan-500/35 bg-[var(--bg)]/75 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--fg-muted)]">
            <span>Dica: {section.hangman.clue}</span>
            <span className="font-mono">
              Erros:{' '}
              {
                guessedLetters.filter(
                  (l) => !section.hangman!.word.toUpperCase().includes(l)
                ).length
              }
              /{section.hangman.maxMistakes ?? 5}
            </span>
          </div>

          {(() => {
            const target = section.hangman!.word.toUpperCase()
            const maxMistakes = section.hangman!.maxMistakes ?? 5
            const mistakes = guessedLetters.filter((l) => !target.includes(l)).length
            const won = target.split('').every((ch) => guessedLetters.includes(ch))
            const lost = mistakes >= maxMistakes && !won

            return (
              <>
                <div className="flex flex-wrap gap-2 font-mono text-base font-bold sm:text-lg">
                  {target.split('').map((ch, i) => {
                    const revealed = guessedLetters.includes(ch) || lost
                    return (
                      <span
                        key={i}
                        className="inline-flex h-9 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)]"
                      >
                        {revealed ? ch : '_'}
                      </span>
                    )
                  })}
                </div>

                {won && (
                  <p className="text-xs font-semibold text-[var(--success)]">
                    Palavra descoberta: {target}!
                  </p>
                )}
                {lost && (
                  <p className="text-xs font-semibold text-rose-500">
                    Fim das tentativas — a palavra era {target}.
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {ALPHABET.map((letter) => {
                    const used = guessedLetters.includes(letter)
                    const hit = used && target.includes(letter)
                    const miss = used && !target.includes(letter)
                    return (
                      <button
                        key={letter}
                        type="button"
                        disabled={used || won || lost}
                        onClick={() => {
                          const next = [...guessedLetters, letter]
                          setGuessedLetters(next)
                          const nowWon = target
                            .split('')
                            .every((ch) => next.includes(ch))
                          if (nowWon) onActivityDone(sectionKey, true)
                        }}
                        className={`h-7 w-7 cursor-pointer rounded-md border font-mono text-xs font-semibold disabled:cursor-default ${
                          hit
                            ? 'border-emerald-500 bg-emerald-500/20 text-[var(--fg)]'
                            : miss
                              ? 'border-rose-500/40 bg-rose-500/10 text-[var(--fg-muted)] opacity-60'
                              : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] hover:border-cyan-500'
                        }`}
                      >
                        {letter}
                      </button>
                    )
                  })}
                </div>

                {(won || lost || guessedLetters.length > 0) && (
                  <button
                    type="button"
                    onClick={() => {
                      setGuessedLetters([])
                      onActivityDone(sectionKey, false)
                    }}
                    className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  >
                    Reiniciar forca
                  </button>
                )}
              </>
            )
          })()}
        </div>
      )}

      {section.kind === 'challenge' && (
        <div className="mt-4 space-y-2.5 rounded-xl border border-amber-500/35 bg-[var(--bg)]/75 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={`draft-${sectionKey}`}
              className="font-mono text-xs font-semibold text-[var(--fg)]"
            >
              Seu rascunho ou resposta:
            </label>

            {draftValue.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onClearDraft(sectionKey)
                  onActivityDone(sectionKey, false)
                }}
                className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] hover:border-rose-500/50 hover:text-[var(--fg)]"
              >
                Limpar
              </button>
            )}
          </div>

          <textarea
            id={`draft-${sectionKey}`}
            rows={4}
            value={draftValue}
            onChange={(e) => {
              onDraftChange(sectionKey, e.target.value)
              onActivityDone(sectionKey, e.target.value.trim().length > 0)
            }}
            placeholder="Escreva aqui sua ideia ou resposta..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 font-mono text-xs leading-6 text-[var(--fg)] placeholder:text-[var(--fg-muted)]/60 focus:border-[var(--accent)] focus:outline-none sm:text-sm"
          />

          <p className="font-mono text-[11px] text-[var(--fg-muted)]">
            {draftValue.trim().length > 0
              ? 'Rascunho salvo neste navegador.'
              : 'Salvo automaticamente neste navegador.'}
          </p>
        </div>
      )}

      {hintsList.length > 0 && (
        <div className="mt-3 space-y-2">
          {revealedHints > 0 && (
            <div className="space-y-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-[var(--fg)]">
              {hintsList.slice(0, revealedHints).map((h, i) => (
                <div key={i}>
                  💡 Dica {i + 1}: {h}
                </div>
              ))}
            </div>
          )}

          {revealedHints < hintsList.length && (
            <button
              type="button"
              onClick={() => setRevealedHints((prev) => prev + 1)}
              className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] hover:border-amber-500/60 hover:text-[var(--fg)]"
            >
              💡 Ver dica ({revealedHints + 1}/{hintsList.length})
            </button>
          )}
        </div>
      )}
    </>
  )
}

export function LessonPlayerClient({ lesson }: LessonPlayerClientProps) {
  const sections = Array.isArray(lesson.sections) ? lesson.sections : []

  const currentIndex = LESSONS.findIndex((item) => item.slug === lesson.slug)
  const previousLesson = currentIndex > 0 ? LESSONS[currentIndex - 1] : null
  const nextLesson =
    currentIndex >= 0 && currentIndex < LESSONS.length - 1
      ? LESSONS[currentIndex + 1]
      : null

  const lessonKey = lesson.id || lesson.slug

  const [user, setUser] = useState<User | null>(null)
  const [completedIds, setCompletedIds] = useState<string[]>([])
  const [savingProgress, setSavingProgress] = useState(false)
  const [progressMessage, setProgressMessage] = useState<string | null>(null)
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [doneActivities, setDoneActivities] = useState<Record<string, boolean>>({})

  const isCompleted = completedIds.includes(lessonKey) || completedIds.includes(lesson.slug)

  const interactiveKinds = new Set<LessonSection['kind']>([
    'challenge',
    'quiz',
    'fill',
    'hangman',
    'wordsearch',
    'order',
    'bug',
    'blocks',
    'match',
    'predict',
    'tf',
    'chips',
  ])
  const totalInteractive = sections.filter((s) => interactiveKinds.has(s.kind)).length
  const completedInteractive = sections.filter(
    (s, i) => interactiveKinds.has(s.kind) && doneActivities[`${lesson.slug}::${i}`]
  ).length
  const activityPercent =
    totalInteractive > 0 ? Math.round((completedInteractive / totalInteractive) * 100) : 0

  useEffect(() => {
    setDrafts(readLocalDrafts())
  }, [])

  useEffect(() => {
    setDoneActivities({})
  }, [lesson.slug])

  useEffect(() => {
    let active = true
    const localIds = readLocalCompletedLessons()
    setCompletedIds(localIds)

    async function loadUserAndProgress() {
      try {
        const supabase = createClient()
        const {
          data: { session },
        } = await supabase.auth.getSession()

        const currentUser = session?.user ?? null
        if (!active) return
        setUser(currentUser)

        if (!currentUser) return

        const { data, error } = await supabase
          .from('user_progress')
          .select('lesson_id')
          .eq('user_id', currentUser.id)

        if (!active || error || !Array.isArray(data)) return

        const remoteIds = data
          .map((row) => row.lesson_id)
          .filter((id): id is string => typeof id === 'string')

        const merged = Array.from(new Set([...localIds, ...remoteIds]))
        setCompletedIds(merged)
        writeLocalCompletedLessons(merged)
      } catch {
        // Mantém fallback local se a consulta falhar
      }
    }

    void loadUserAndProgress()

    return () => {
      active = false
    }
  }, [lessonKey])

  function handleDraftChange(draftKey: string, value: string) {
    setDrafts((prev) => {
      const next = { ...prev, [draftKey]: value }
      writeLocalDrafts(next)
      return next
    })
  }

  function handleClearDraft(draftKey: string) {
    setDrafts((prev) => {
      const next = { ...prev }
      delete next[draftKey]
      writeLocalDrafts(next)
      return next
    })
  }

  function handleActivityDone(key: string, done: boolean) {
    setDoneActivities((prev) => ({ ...prev, [key]: done }))
  }

  async function handleToggleCompleted() {
    setProgressMessage(null)
    setSavingProgress(true)

    const nextCompleted = !isCompleted
    const targetIds = Array.from(new Set([lessonKey, lesson.slug].filter(Boolean)))

    const updatedIds = nextCompleted
      ? Array.from(new Set([...completedIds, lessonKey]))
      : completedIds.filter((id) => !targetIds.includes(id))

    setCompletedIds(updatedIds)
    writeLocalCompletedLessons(updatedIds)

    try {
      let activeUser = user
      const supabase = createClient()

      if (!activeUser) {
        const {
          data: { session },
        } = await supabase.auth.getSession()
        activeUser = session?.user ?? null
        setUser(activeUser)
      }

      if (!activeUser) {
        setProgressMessage(
          nextCompleted
            ? 'Salvo neste dispositivo. Entre na sua conta para sincronizar na nuvem.'
            : 'Removido deste dispositivo.'
        )
        return
      }

      if (nextCompleted) {
        const { error } = await supabase.from('user_progress').upsert(
          {
            user_id: activeUser.id,
            lesson_id: lessonKey,
            completed_at: new Date().toISOString(),
          },
          { onConflict: 'user_id,lesson_id' }
        )

        if (error) {
          setProgressMessage('Salvo localmente; não foi possível sincronizar com o banco agora.')
          return
        }

        setProgressMessage('Aula marcada como concluída.')
      } else {
        const { error } = await supabase
          .from('user_progress')
          .delete()
          .eq('user_id', activeUser.id)
          .in('lesson_id', targetIds)

        if (error) {
          setProgressMessage('Removida localmente; não foi possível atualizar no banco agora.')
          return
        }

        setProgressMessage('Marcação de concluída removida.')
      }
    } catch {
      setProgressMessage('Estado atualizado localmente.')
    } finally {
      setSavingProgress(false)
    }
  }

  return (
    <article key={lesson.slug} className="min-w-0 space-y-5 sm:space-y-6">
      {/* Barra superior com voltar e conclusão da aula */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <Link
          href="/aulas"
          className="inline-flex min-h-[34px] w-fit items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 px-3 py-1.5 text-xs font-semibold text-[var(--fg-muted)] hover:border-[var(--accent)]/60 hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <span aria-hidden="true">←</span>
          <span>Voltar para aulas</span>
        </Link>

        <button
          type="button"
          onClick={handleToggleCompleted}
          disabled={savingProgress}
          aria-pressed={isCompleted}
          className={`inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-60 ${
            isCompleted
              ? 'border-[var(--success)]/45 bg-[var(--success)]/12 text-[var(--success)]'
              : 'border-[var(--border)] bg-[var(--bg)]/70 text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
          }`}
        >
          <span aria-hidden="true">{isCompleted ? '✓' : '○'}</span>
          <span>
            {savingProgress
              ? 'Salvando...'
              : isCompleted
                ? 'Aula concluída'
                : 'Marcar como concluída'}
          </span>
        </button>
      </div>

      {totalInteractive > 0 && (
        <div className="space-y-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/65 px-4 py-3">
          <div className="flex items-center justify-between font-mono text-xs text-[var(--fg-muted)]">
            <span>Atividades da aula</span>
            <span>
              {completedInteractive}/{totalInteractive} ({activityPercent}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
            <div
              className="h-full rounded-full bg-[var(--accent)]"
              style={{ width: `${activityPercent}%` }}
            />
          </div>
        </div>
      )}

      {progressMessage && (
        <p
          role="status"
          className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 px-3.5 py-2 text-xs text-[var(--fg-muted)]"
        >
          {progressMessage}
        </p>
      )}

      {/* Cabeçalho direto da aula */}
      <header className="min-w-0 space-y-2 border-b border-[var(--border)] pb-4 sm:pb-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--fg-muted)]">
          <span>{lesson.module}</span>
          {lesson.duration && (
            <>
              <span aria-hidden="true">·</span>
              <span>{lesson.duration}</span>
            </>
          )}
        </div>

        <h1 className="break-words text-xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
          {lesson.title}
        </h1>

        {lesson.summary && (
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
            {lesson.summary}
          </p>
        )}
      </header>

      {/* Corpo da aula */}
      {sections.length > 0 ? (
        <div className="min-w-0 space-y-4">
          {sections.map((section, idx) => {
            const meta = getSectionMeta(section.kind)
            const sectionKey = `${lesson.slug}::${idx}`

            return (
              <section
                key={`${lesson.slug}-section-${idx}`}
                className={`min-w-0 rounded-2xl border p-4 shadow-xs sm:p-6 ${meta.cardClass}`}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  {section.heading && (
                    <h2 className="min-w-0 break-words text-base font-semibold leading-snug tracking-tight text-[var(--fg)] sm:text-lg">
                      {section.heading}
                    </h2>
                  )}

                  {meta.badge && (
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${meta.badgeClass}`}
                    >
                      {meta.badge}
                    </span>
                  )}
                </div>

                {section.body && (
                  <p className="min-w-0 whitespace-pre-line break-words text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
                    {renderFormattedBody(section.body)}
                  </p>
                )}

                {section.code && (
                  <pre className="mt-4 w-full max-w-full overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 font-mono text-xs leading-6 text-[var(--fg)] sm:p-4 sm:text-sm">
                    <code>{section.code}</code>
                  </pre>
                )}

                <InteractiveSectionBlock
                  section={section}
                  sectionKey={sectionKey}
                  draftValue={drafts[sectionKey] ?? ''}
                  onDraftChange={handleDraftChange}
                  onClearDraft={handleClearDraft}
                  onActivityDone={handleActivityDone}
                />
              </section>
            )
          })}
        </div>
      ) : (
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:p-5">
          Conteúdo da aula disponível na trilha.
        </div>
      )}

      {/* Rodapé de navegação entre aulas */}
      <nav
        aria-label="Navegação entre aulas"
        className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5"
      >
        {previousLesson ? (
          <Link
            href={`/aulas/${previousLesson.slug}`}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 px-4 py-2 text-xs font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:text-sm"
          >
            <span aria-hidden="true">←</span>
            <span>Aula anterior</span>
          </Link>
        ) : (
          <Link
            href="/aulas"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)]/50 px-4 py-2 text-xs font-semibold text-[var(--fg-muted)] hover:border-[var(--accent)]/60 hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:text-sm"
          >
            <span aria-hidden="true">←</span>
            <span>Voltar para aulas</span>
          </Link>
        )}

        {nextLesson ? (
          <Link
            href={`/aulas/${nextLesson.slug}`}
            className="ml-auto inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 px-4 py-2 text-xs font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:text-sm"
          >
            <span>Próxima aula</span>
            <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <Link
            href="/aulas"
            className="ml-auto inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)]/50 px-4 py-2 text-xs font-semibold text-[var(--accent)] hover:border-[var(--accent)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:text-sm"
          >
            <span>Voltar para aulas</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
