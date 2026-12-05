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
    <div className="mx-auto w-full max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/desafios"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--fg-muted)] motion-safe:transition-transform motion-safe:duration-150 motion-safe:hover:-translate-x-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <span aria-hidden="true">←</span>
          <span>Voltar para desafios</span>
        </Link>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 sm:p-6 shadow-xs">
        <ChallengeRunner challenge={challenge} />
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
      <div className="mx-auto mb-5 flex w-full max-w-4xl items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          Codelab João &bull; Desafio
        </span>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-4xl rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-sm text-[var(--fg-muted)] shadow-xs">
            <span className="inline-flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span>Carregando desafio...</span>
            </span>
          </div>
        }
      >
        <DesafioDetalheContent params={params} />
      </Suspense>
    </LessonStageShell>
  )
}