'use client'

import { useParams } from 'next/navigation'
import { JS_CHALLENGES, getChallengeBySlug } from '@/data/challenges'
import { ChallengeRunner } from '@/components/challenge-runner'

export function DesafioDetalheClient() {
  const params = useParams<{ slug: string }>()
  const slug = typeof params?.slug === 'string' ? params.slug : ''
  const challenge = getChallengeBySlug(slug)

  if (!challenge) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-sm text-[var(--fg-muted)]">
        Desafio não encontrado.
      </div>
    )
  }

  const currentIndex = JS_CHALLENGES.findIndex((item) => item.slug === challenge.slug)
  const nextChallenge =
    currentIndex >= 0 && currentIndex + 1 < JS_CHALLENGES.length
      ? JS_CHALLENGES[currentIndex + 1]
      : null

  return <ChallengeRunner challenge={challenge} nextChallenge={nextChallenge} />
}

export default DesafioDetalheClient