import { createClient } from '@/lib/supabase/client'

export const CHALLENGES_STORAGE_KEY = 'codelab_joao_desafios_concluidos_v1'
export const PROGRESS_UPDATED_EVENT = 'codelab-progress-updated'
const CHALLENGE_PREFIX = 'challenge:'

function toDbChallengeId(slug: string): string {
  return `${CHALLENGE_PREFIX}${slug}`
}

function fromDbChallengeId(dbId: string): string | null {
  return dbId.startsWith(CHALLENGE_PREFIX)
    ? dbId.slice(CHALLENGE_PREFIX.length)
    : null
}

export function readLocalCompletedChallenges(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(CHALLENGES_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return Array.from(
      new Set(parsed.filter((item): item is string => typeof item === 'string'))
    )
  } catch {
    return []
  }
}

export function writeLocalCompletedChallenges(slugs: string[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(
      CHALLENGES_STORAGE_KEY,
      JSON.stringify(Array.from(new Set(slugs)))
    )
    window.dispatchEvent(new Event(PROGRESS_UPDATED_EVENT))
  } catch {
    // Ignora erro de acesso ao localStorage
  }
}

export async function setChallengeCompletedInDb(
  slug: string,
  completed: boolean
): Promise<void> {
  try {
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) return

    const dbChallengeId = toDbChallengeId(slug)

    if (completed) {
      await supabase
        .from('user_progress')
        .upsert(
          { user_id: user.id, lesson_id: dbChallengeId },
          { onConflict: 'user_id,lesson_id' }
        )
    } else {
      await supabase
        .from('user_progress')
        .delete()
        .eq('user_id', user.id)
        .eq('lesson_id', dbChallengeId)
    }
  } catch {
    // Mantém o estado local mesmo se houver falha de rede
  }
}

export async function syncCompletedChallengesWithDb(): Promise<string[]> {
  const localSlugs = readLocalCompletedChallenges()

  try {
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) return localSlugs

    const { data, error } = await supabase
      .from('user_progress')
      .select('lesson_id')
      .eq('user_id', user.id)
      .like('lesson_id', `${CHALLENGE_PREFIX}%`)

    if (error || !Array.isArray(data)) return localSlugs

    const remoteSlugs = data
      .map((row) =>
        typeof row.lesson_id === 'string' ? fromDbChallengeId(row.lesson_id) : null
      )
      .filter((slug): slug is string => Boolean(slug))

    const merged = Array.from(new Set([...localSlugs, ...remoteSlugs]))
    writeLocalCompletedChallenges(merged)
    return merged
  } catch {
    return localSlugs
  }
}