'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { JS_CHALLENGES, getChallengeBySlug } from '@/data/challenges'
import { ChallengeRunner } from '@/components/challenge-runner'

export function DesafioDetalheClient() {
  const params = useParams<{ slug: string }>()
  const slug = typeof params?.slug === 'string' ? params.slug : ''
  const challenge = getChallengeBySlug(slug)

  if (!challenge) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-sm text-[var(--fg-muted)]">
        <p>Desafio não encontrado.</p>
        <Link
          href="/desafios"
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <span aria-hidden="true">←</span>
          <span>Voltar para desafios</span>
        </Link>
      </div>
    )
  }

  const currentIndex = JS_CHALLENGES.findIndex((item) => item.slug === challenge.slug)
  const nextChallenge =
    currentIndex >= 0 && currentIndex + 1 < JS_CHALLENGES.length
      ? JS_CHALLENGES[currentIndex + 1]
      : null

  return (
    <ChallengeRunner
      key={challenge.slug}
      challenge={challenge}
      nextChallenge={nextChallenge}
    />
  )
}

export default DesafioDetalheClient
