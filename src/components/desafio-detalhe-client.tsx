'use client'

import { useParams } from 'next/navigation'
import { getChallengeBySlug } from '@/data/challenges'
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

  return <ChallengeRunner challenge={challenge} />
}