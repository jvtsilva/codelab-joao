import { Suspense } from 'react'
import { JS_CHALLENGES } from '@/data/challenges'
import { LessonStageShell } from '@/components/lesson-stage-shell'
import { DesafioDetalheClient } from '@/components/desafio-detalhe-client'

export function generateStaticParams() {
  return JS_CHALLENGES.map((challenge) => ({
    slug: challenge.slug,
  }))
}

function DesafioDetalheFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-sm text-[var(--fg-muted)] shadow-xs">
        Carregando desafio...
      </div>
    </div>
  )
}

export default function DesafioDetalhePage() {
  return (
    <LessonStageShell>
      <Suspense fallback={<DesafioDetalheFallback />}>
        <DesafioDetalheClient />
      </Suspense>
    </LessonStageShell>
  )
}