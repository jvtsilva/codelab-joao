import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getChallengeBySlug, JS_CHALLENGES } from '@/data/challenges'
import { ChallengeRunner } from '@/components/challenge-runner'
import { LessonStageShell } from '@/components/lesson-stage-shell'

export function generateStaticParams() {
  return JS_CHALLENGES.map((challenge) => ({
    slug: challenge.slug,
  }))
}

async function DesafioDetalheContent({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const challenge = getChallengeBySlug(slug)

  if (!challenge) {
    notFound()
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/desafios"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-3.5 py-1.5 font-mono text-xs text-[var(--fg-muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <span>←</span>
          <span>Voltar para todos os desafios</span>
        </Link>

        <span className="font-mono text-xs text-[var(--fg-muted)]">
          desafios/<span className="text-[var(--fg)]">{challenge.slug}</span>
        </span>
      </div>

      <div className="relative group/runner">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[var(--accent)]/30 via-[var(--accent)]/10 to-[var(--accent)]/25 blur-xl opacity-60 transition-opacity duration-300 group-hover/runner:opacity-100"
        />
        <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/95 p-4 sm:p-7 shadow-2xl backdrop-blur-xl">
          <ChallengeRunner challenge={challenge} />
        </div>
      </div>
    </div>
  )
}

export default function DesafioDetalhePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <LessonStageShell>
      <div className="mx-auto mb-6 flex w-full max-w-4xl items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          Codelab João &bull; Desafio
        </span>

        <span className="hidden sm:inline font-mono text-xs text-[var(--fg-muted)]">
          sandbox/js
        </span>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-4xl rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/90 p-6 sm:p-8 font-mono text-sm text-[var(--fg-muted)] shadow-xl backdrop-blur-xl">
            <span className="inline-flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] animate-ping" />
              <span>carregando desafio...</span>
            </span>
          </div>
        }
      >
        <DesafioDetalheContent params={params} />
      </Suspense>
    </LessonStageShell>
  )
}