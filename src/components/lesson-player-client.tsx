'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'
import { LESSONS, type Lesson } from '@/lib/lessons'

const LESSONS_STORAGE_KEY = 'codelab_joao_aulas_concluidas_v1'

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

  const isCompleted = completedIds.includes(lessonKey) || completedIds.includes(lesson.slug)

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
    <article className="min-w-0 space-y-5 sm:space-y-6">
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
          className={`inline-flex min-h-[36px] items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-60 cursor-pointer ${
            isCompleted
              ? 'border-[var(--success)]/45 bg-[var(--success)]/12 text-[var(--success)] hover:bg-[var(--success)]/20'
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
          {sections.map((section, idx) => (
            <section
              key={`${lesson.slug}-section-${idx}`}
              className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-4 sm:p-6 shadow-xs"
            >
              {section.heading && (
                <h2 className="mb-3 min-w-0 break-words text-base font-semibold leading-snug tracking-tight text-[var(--fg)] sm:text-lg">
                  {section.heading}
                </h2>
              )}

              {section.body && (
                <p className="min-w-0 break-words text-sm leading-relaxed text-[var(--fg-muted)] sm:text-[15px]">
                  {section.body}
                </p>
              )}

              {section.code && (
                <pre className="mt-4 w-full max-w-full overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 font-mono text-xs leading-6 text-[var(--fg)] sm:p-4 sm:text-sm">
                  <code>{section.code}</code>
                </pre>
              )}
            </section>
          ))}
        </div>
      ) : (
        <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:p-5">
          Conteúdo da aula disponível na trilha.
        </div>
      )}

      {/* Rodapé de navegação entre aulas */}
      <nav
        aria-label="Navegação entre aulas"
        className="grid gap-3 border-t border-[var(--border)] pt-5 sm:grid-cols-2"
      >
        {previousLesson ? (
          <Link
            href={`/aulas/${previousLesson.slug}`}
            className="group flex min-w-0 flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 px-4 py-3 text-left motion-safe:transition-transform motion-safe:duration-150 motion-safe:hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="text-xs font-semibold text-[var(--fg-muted)] group-hover:text-[var(--accent)]">
              ← Aula anterior
            </span>
            <span className="mt-0.5 truncate text-sm font-semibold text-[var(--fg)]">
              {previousLesson.title}
            </span>
          </Link>
        ) : (
          <Link
            href="/aulas"
            className="group flex min-w-0 flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)]/50 px-4 py-3 text-left hover:border-[var(--accent)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="text-xs font-semibold text-[var(--fg-muted)] group-hover:text-[var(--accent)]">
              ← Início da trilha
            </span>
            <span className="mt-0.5 truncate text-sm font-semibold text-[var(--fg)]">
              Voltar para módulos e aulas
            </span>
          </Link>
        )}

        {nextLesson ? (
          <Link
            href={`/aulas/${nextLesson.slug}`}
            className="group flex min-w-0 flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 px-4 py-3 text-right motion-safe:transition-transform motion-safe:duration-150 motion-safe:hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="text-xs font-semibold text-[var(--accent)]">
              Próxima aula →
            </span>
            <span className="mt-0.5 truncate text-sm font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
              {nextLesson.title}
            </span>
          </Link>
        ) : (
          <Link
            href="/aulas"
            className="group flex min-w-0 flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)]/50 px-4 py-3 text-right hover:border-[var(--accent)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="text-xs font-semibold text-[var(--accent)]">
              Concluir trilha →
            </span>
            <span className="mt-0.5 truncate text-sm font-semibold text-[var(--fg)]">
              Voltar para módulos e aulas
            </span>
          </Link>
        )}
      </nav>
    </article>
  )
}