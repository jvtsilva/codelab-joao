import { createClient } from '@/lib/supabase/client'

export const CHALLENGES_STORAGE_KEY = 'codelab_joao_desafios_concluidos_v1'
export const PROGRESS_UPDATED_EVENT = 'codelab-progress-updated'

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
): Promise<{ saved: boolean; reason?: string }> {
  try {
    const supabase = createClient()
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      return { saved: false, reason: 'Usuário não autenticado.' }
    }

    if (completed) {
      const { error } = await supabase
        .from('challenge_progress')
        .upsert(
          { user_id: user.id, challenge_slug: slug },
          { onConflict: 'user_id,challenge_slug' }
        )

      if (error) {
        return { saved: false, reason: error.message }
      }
      return { saved: true }
    }

    const { error } = await supabase
      .from('challenge_progress')
      .delete()
      .eq('user_id', user.id)
      .eq('challenge_slug', slug)

    if (error) {
      return { saved: false, reason: error.message }
    }
    return { saved: true }
  } catch (err) {
    return {
      saved: false,
      reason: err instanceof Error ? err.message : 'Erro de rede ao salvar no banco.',
    }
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
      .from('challenge_progress')
      .select('challenge_slug')
      .eq('user_id', user.id)

    if (error || !Array.isArray(data)) return localSlugs

    const remoteSlugs = data
      .map((row) => row.challenge_slug)
      .filter((slug): slug is string => typeof slug === 'string')

    const merged = Array.from(new Set([...localSlugs, ...remoteSlugs]))
    writeLocalCompletedChallenges(merged)
    return merged
  } catch {
    return localSlugs
  }
}