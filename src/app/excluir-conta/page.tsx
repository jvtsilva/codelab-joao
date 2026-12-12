'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { ThemeToggle } from '@/components/theme-toggle'

const LESSONS_STORAGE_KEY = 'codelab_joao_aulas_concluidas_v1'
const CHALLENGES_STORAGE_KEY = 'codelab_joao_desafios_concluidos_v1'
const PROGRESS_UPDATED_EVENT = 'codelab-progress-updated'

export default function ExcluirContaPage() {
  const router = useRouter()
  const [confirmText, setConfirmText] = useState('')
  const [acceptedLgpd, setAcceptedLgpd] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const canSubmit =
    confirmText.trim().toUpperCase() === 'EXCLUIR' && acceptedLgpd && !submitting

  async function handleDeleteAccount(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return

    setSubmitting(true)
    setErrorMsg(null)

    const supabase = createClient()
    const {
      data: { session },
    } = await supabase.auth.getSession()

    if (!session?.access_token) {
      setSubmitting(false)
      router.replace('/login?next=%2Fexcluir-conta')
      return
    }

    const response = await fetch('/api/account/delete', {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    })

    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as { error?: string } | null
      setSubmitting(false)
      setErrorMsg(body?.error ?? 'Falha ao excluir a conta.')
      return
    }

    try {
      window.localStorage.removeItem(LESSONS_STORAGE_KEY)
      window.localStorage.removeItem(CHALLENGES_STORAGE_KEY)
      window.dispatchEvent(new Event(PROGRESS_UPDATED_EVENT))
    } catch {
      // Ignora erro de acesso ao localStorage
    }

    // A conta e seus tokens já foram removidos no servidor; limpa só a sessão local
    await supabase.auth.signOut({ scope: 'local' }).catch(() => null)
    router.replace('/cadastro?status=conta-excluida')
    router.refresh()
  }

  return (
    <main className="min-h-screen px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-2xl space-y-6 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8">
        <div>
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/dashboard"
              className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] hover:underline"
            >
              ← Voltar ao Painel
            </Link>
            <ThemeToggle />
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-[var(--fg)]">
            Excluir conta (LGPD)
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
            Essa ação remove sua conta de acesso, encerra sessões ativas e apaga o histórico
            salvo de aulas e desafios de forma permanente. Em caso de dúvida sobre dados
            pessoais, fale com{' '}
            <span className="font-mono text-xs text-[var(--fg)]">codelab.joao@gmail.com</span>.
          </p>
        </div>

        <form onSubmit={handleDeleteAccount} className="space-y-5">
          <label className="flex items-start gap-3 text-sm text-[var(--fg-muted)] cursor-pointer">
            <input
              type="checkbox"
              checked={acceptedLgpd}
              onChange={(e) => setAcceptedLgpd(e.target.checked)}
              className="mt-1 accent-[var(--accent)]"
            />
            <span>
              Entendo que a exclusão é irreversível, encerrará o acesso em todos os dispositivos e
              apagará meu progresso de aulas e desafios no Codelab João.
            </span>
          </label>

          <div className="space-y-2">
            <label
              htmlFor="confirm-delete"
              className="block font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]"
            >
              Digite EXCLUIR para confirmar
            </label>
            <input
              id="confirm-delete"
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="EXCLUIR"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 font-mono text-sm text-[var(--fg)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-lg border border-[var(--danger)]/40 bg-[var(--danger)]/10 px-4 py-3 text-sm text-[var(--danger)]"
            >
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={!canSubmit}
            className="rounded-lg border border-[var(--danger)]/50 bg-[var(--danger)]/15 px-5 py-2.5 text-sm font-semibold text-[var(--danger)] transition hover:bg-[var(--danger)]/25 disabled:opacity-50 cursor-pointer"
          >
            {submitting ? 'Excluindo conta...' : 'Excluir minha conta permanentemente'}
          </button>
        </form>
      </div>
    </main>
  )
}
