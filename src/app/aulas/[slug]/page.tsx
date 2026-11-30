import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { LESSONS, getLessonBySlug } from '@/lib/lessons'
import { LessonPlayerClient } from '@/components/lesson-player-client'
import { LessonStageShell } from '@/components/lesson-stage-shell'
import { ThemeToggle } from '@/components/theme-toggle'

interface AulaPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({
    slug: lesson.slug,
  }))
}

async function LessonLoader({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const lesson = getLessonBySlug(slug)

  if (!lesson) {
    notFound()
  }

  return <LessonPlayerClient lesson={lesson} />
}

export default function AulaPage({ params }: AulaPageProps) {
  return (
    <LessonStageShell>
      <div className="mx-auto mb-6 flex w-full max-w-4xl items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          Codelab João &bull; Aula
        </span>
        <ThemeToggle />
      </div>

      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-4xl rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/90 p-6 sm:p-8 font-mono text-sm text-[var(--fg-muted)] shadow-xl backdrop-blur-xl">
            <span className="inline-flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] animate-ping" />
              <span>carregando aula...</span>
            </span>
          </div>
        }
      >
        <div className="relative group/lesson mx-auto w-full max-w-4xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[var(--accent)]/30 via-[var(--accent)]/10 to-[var(--accent)]/25 blur-xl opacity-60 transition-opacity duration-300 group-hover/lesson:opacity-100"
          />
          <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/95 p-4 sm:p-7 shadow-2xl backdrop-blur-xl">
            <LessonLoader params={params} />
          </div>
        </div>
      </Suspense>
    </LessonStageShell>
  )
}