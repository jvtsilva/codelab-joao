// src/app/desafios/page.tsx
import { JS_CHALLENGES } from '@/data/challenges'
import { LessonStageShell } from '@/components/lesson-stage-shell'
import { ChallengesCatalogClient } from '@/components/challenges-catalog-client'

export default function DesafiosPage() {
  return (
    <LessonStageShell>
      <ChallengesCatalogClient challenges={JS_CHALLENGES} />
    </LessonStageShell>
  )
}