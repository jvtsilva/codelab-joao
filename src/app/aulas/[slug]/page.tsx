import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LESSONS, getLessonBySlug } from '@/lib/lessons'
import { LessonPlayerClient } from '@/components/lesson-player-client'
import { LessonStageShell } from '@/components/lesson-stage-shell'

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
      <div className="mx-auto w-full max-w-4xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Codelab João · Aula
          </span>

          <Link
            href="/aulas"
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--fg)]"
          >
            <span aria-hidden="true">←</span>
            <span>Todas as aulas</span>
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 text-sm text-[var(--fg-muted)] shadow-xs sm:p-6">
              <span className="inline-flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span>Carregando aula...</span>
              </span>
            </div>
          }
        >
          <div className="w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 shadow-xs sm:p-6">
            <LessonLoader params={params} />
          </div>
        </Suspense>
      </div>
    </LessonStageShell>
  )
}
