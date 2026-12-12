'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { ThemeToggle } from '@/components/theme-toggle'

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string
          callback: (token: string) => void
          'expired-callback'?: () => void
          'error-callback'?: () => void
          theme?: 'light' | 'dark' | 'auto'
        }
      ) => string
      reset: (widgetId?: string) => void
      remove: (widgetId?: string) => void
    }
  }
}

function getSafeNextPath(rawNext: string | null): string {
  if (!rawNext) return '/dashboard'
  if (!rawNext.startsWith('/') || rawNext.startsWith('//') || rawNext.includes('\\')) {
    return '/dashboard'
  }
  return rawNext
}

function sanitizePreview(value: string, fallback: string, maxLen = 32): string {
  const clean = value.replace(/[\r\n]+/g, ' ').trim()
  if (!clean) return fallback
  return clean.length > maxLen ? `${clean.slice(0, maxLen)}...` : clean
}

function LoginFormContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const cadastroConcluido = searchParams.get('cadastro') === 'ok'
  const authCallbackError = searchParams.get('erro') === 'auth'
  const nextPath = getSafeNextPath(searchParams.get('next'))
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || ''

  const [mode, setMode] = useState<'options' | 'email'>('options')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [checkingSession, setCheckingSession] = useState(true)
  const [loadingEmail, setLoadingEmail] = useState(false)
  const [loadingGoogle, setLoadingGoogle] = useState(false)
  const [error, setError] = useState<string | null>(
    authCallbackError ? 'Não foi possível concluir a autenticação. Tente novamente.' : null
  )

  const widgetContainerRef = useRef<HTMLDivElement | null>(null)
  const widgetIdRef = useRef<string | null>(null)

  useEffect(() => {
    setLoadingEmail(false)
    setLoadingGoogle(false)

    const handlePageShow = () => {
      setLoadingEmail(false)
      setLoadingGoogle(false)
    }

    window.addEventListener('pageshow', handlePageShow)
    return () => window.removeEventListener('pageshow', handlePageShow)
  }, [])

  useEffect(() => {
    let active = true

    async function checkExistingSession() {
      try {
        const supabase = createClient()
        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (!active) return

        if (user) {
          router.replace(nextPath)
          return
        }
      } catch {
        if (!active) return
      }

      if (active) {
        setCheckingSession(false)
      }
    }

    void checkExistingSession()

    return () => {
      active = false
    }
  }, [router, nextPath])

  useEffect(() => {
    if (mode !== 'email' || checkingSession || !turnstileSiteKey) return

    let active = true

    const mountWidget = () => {
      if (!active || !widgetContainerRef.current || !window.turnstile) return
      if (widgetIdRef.current) return

      widgetIdRef.current = window.turnstile.render(widgetContainerRef.current, {
        sitekey: turnstileSiteKey,
        theme: 'auto',
        callback: (token: string) => {
          setTurnstileToken(token)
        },
        'expired-callback': () => {
          setTurnstileToken('')
        },
        'error-callback': () => {
          setTurnstileToken('')
        },
      })
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
    )

    let createdScript: HTMLScriptElement | null = null

    if (window.turnstile) {
      mountWidget()
    } else if (existingScript) {
      existingScript.addEventListener('load', mountWidget)
    } else {
      const script = document.createElement('script')
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.defer = true
      script.onload = mountWidget
      document.head.appendChild(script)
      createdScript = script
    }

    return () => {
      active = false
      existingScript?.removeEventListener('load', mountWidget)
      if (createdScript) {
        createdScript.onload = null
      }
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current)
        } catch {
          // Ignora erro caso o widget já tenha sido desmontado
        }
        widgetIdRef.current = null
      }
      setTurnstileToken('')
    }
  }, [mode, checkingSession, turnstileSiteKey])

  function resetTurnstile() {
    setTurnstileToken('')
    if (widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current)
      } catch {
        // Ignora erro caso o widget não esteja pronto
      }
    }
  }

  async function handleGoogleLogin() {
    setError(null)
    setLoadingGoogle(true)

    try {
      const supabase = createClient()
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(
        nextPath
      )}`

      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
        },
      })

      if (oauthError) {
        setError('Não foi possível iniciar o login com Google. Tente novamente.')
        setLoadingGoogle(false)
      }
    } catch {
      setError('Erro de conexão ao tentar entrar com Google.')
      setLoadingGoogle(false)
    }
  }

  async function handleEmailSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (loadingEmail) return
    setError(null)

    const normalizedEmail = email.trim().toLowerCase()

    if (!normalizedEmail || !password) {
      setError('Preencha seu e-mail e sua senha.')
      return
    }

    if (turnstileSiteKey && !turnstileToken) {
      setError('Conclua a verificação de segurança antes de entrar.')
      return
    }

    setLoadingEmail(true)

    try {
      const supabase = createClient()
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
        options: turnstileToken ? { captchaToken: turnstileToken } : undefined,
      })

      if (signInError) {
        setError('E-mail ou senha inválidos ou verificação expirada.')
        resetTurnstile()
        return
      }

      setPassword('')
      setTurnstileToken('')
      router.replace(nextPath)
      router.refresh()
    } catch {
      setError('Erro de conexão ao tentar entrar. Tente novamente.')
      resetTurnstile()
    } finally {
      setLoadingEmail(false)
    }
  }

  if (checkingSession) {
    return (
      <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/90 p-6 sm:p-8 text-center font-mono text-sm text-[var(--fg-muted)] shadow-2xl backdrop-blur-xl">
        <span className="inline-flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] animate-ping" />
          <span>verificando sessão...</span>
        </span>
      </div>
    )
  }

  const isBusy = loadingGoogle || loadingEmail
  const previewIdentity =
    mode === 'email' && email.trim()
      ? sanitizePreview(email.toLowerCase(), 'estudante@codelab.dev', 32)
      : 'estudante@codelab.dev'

  return (
    <div className="grid w-full max-w-md lg:max-w-5xl items-center gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="hidden lg:block lg:col-span-7 space-y-4">
        <div className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/85 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/60">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[var(--accent)]/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-[var(--accent)]/15 blur-3xl"
          />

          <div className="relative flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)]/80 px-4 py-3">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-rose-500/80 transition-transform duration-200 group-hover:scale-110" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80 transition-transform duration-200 group-hover:scale-110" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80 transition-transform duration-200 group-hover:scale-110" />
            </div>

            <span className="font-mono text-xs text-[var(--fg-muted)]">
              codelab/
              <span className="text-[var(--fg)]">
                {mode === 'email' ? 'email-auth.ts' : 'workspace.ts'}
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              live
            </span>
          </div>

          <div className="relative overflow-x-auto px-4 py-4 sm:px-6 sm:py-5 font-mono text-xs sm:text-[13px] leading-6 sm:leading-7">
            <div className="flex gap-4">
              <div
                aria-hidden="true"
                className="select-none text-right text-[var(--fg-muted)]/40"
              >
                <div>01</div>
                <div>02</div>
                <div>03</div>
                <div>04</div>
                <div>05</div>
              </div>

              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-[var(--fg-muted)]">
                  <span className="text-[var(--accent)]">import</span> {'{ '}
                  <span className="text-[var(--fg)]">trilha</span>,{' '}
                  <span className="text-[var(--fg)]">desafios</span>
                  {' } '}
                  <span className="text-[var(--accent)]">from</span>{' '}
                  <span className="text-emerald-500">&apos;@codelab/joao&apos;</span>
                </p>
                <p className="text-[var(--fg-muted)]">
                  <span className="text-[var(--accent)]">const</span>{' '}
                  <span className="text-[var(--fg)]">modo</span> ={' '}
                  <span className="text-amber-400">&apos;{mode}&apos;</span>
                </p>
                <p className="text-[var(--fg-muted)]">
                  <span className="text-[var(--accent)]">const</span>{' '}
                  <span className="text-[var(--fg)]">alvo</span> ={' '}
                  <span className="text-sky-400">&apos;{previewIdentity}&apos;</span>
                </p>
                <p className="text-[var(--fg-muted)]">
                  <span className="text-[var(--accent)]">await</span> trilha.
                  <span className="text-[var(--fg)]">desbloquearProgresso</span>(alvo)
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-[var(--accent)] animate-pulse"
                  />
                </p>
                <p className="text-[var(--fg-muted)]/75">
                  {'// código, lógica e prática no seu ritmo'}
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--bg-subtle)]/50 px-4 py-2.5 sm:px-6 font-mono text-[11px] text-[var(--fg-muted)]">
            <span>JS · Lógica · Desafios</span>
            <span className="text-[var(--accent)]">destino: {nextPath}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/75 p-3.5 backdrop-blur-md transition hover:border-[var(--accent)]/50">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
              Aulas
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[var(--fg)]">
              Passo a passo
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/75 p-3.5 backdrop-blur-md transition hover:border-[var(--accent)]/50">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
              Prática
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[var(--accent)]">
              Desafios reais
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/75 p-3.5 backdrop-blur-md transition hover:border-[var(--accent)]/50">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
              Acesso
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[var(--fg)]">
              Google ou E-mail
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 relative group/card">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[var(--accent)]/40 via-[var(--accent)]/10 to-[var(--accent)]/35 blur-xl opacity-75 transition-opacity duration-300 group-hover/card:opacity-100"
        />

        <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/95 p-5 sm:p-7 shadow-2xl backdrop-blur-xl">
          <div className="mb-6 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] transition hover:border-[var(--accent)]"
              >
                <span>&larr;</span>
                <span>Codelab João</span>
              </Link>

              <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
                Entrar
              </h1>
              <p className="mt-1 text-sm leading-relaxed text-[var(--fg-muted)]">
                Escolha como deseja acessar sua conta.
              </p>
            </div>

            <div className="shrink-0">
              <ThemeToggle />
            </div>
          </div>

          {cadastroConcluido && !error && (
            <div
              role="status"
              className="mb-5 rounded-xl border border-[var(--success)]/40 bg-[var(--success)]/10 px-4 py-3 text-sm text-[var(--success)]"
            >
              Conta criada com sucesso! Faça login para continuar.
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-[var(--danger)]/40 bg-[var(--danger)]/10 px-4 py-3 text-sm text-[var(--danger)]"
            >
              {error}
            </div>
          )}

          {mode === 'options' ? (
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isBusy}
                className="flex min-h-[48px] w-full items-center justify-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm font-semibold text-[var(--fg)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)] hover:shadow-md active:translate-y-0 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
              >
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z"
                  />
                </svg>
                <span>{loadingGoogle ? 'Conectando ao Google...' : 'Continuar com Google'}</span>
              </button>

              <div className="relative flex items-center py-1.5">
                <div className="flex-grow border-t border-[var(--border)]" />
                <span className="mx-3 rounded-full border border-[var(--border)]/80 bg-[var(--bg-subtle)]/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
                  ou
                </span>
                <div className="flex-grow border-t border-[var(--border)]" />
              </div>

              <button
                type="button"
                disabled={isBusy}
                onClick={() => {
                  setError(null)
                  setLoadingEmail(false)
                  setMode('email')
                }}
                className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-fg)] shadow-lg shadow-[var(--accent)]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] hover:shadow-xl hover:shadow-[var(--accent)]/30 active:translate-y-0 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>Entrar com e-mail</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleEmailSubmit} className="space-y-4" noValidate>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => {
                    setError(null)
                    setLoadingEmail(false)
                    setMode('options')
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs text-[var(--fg-muted)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--accent)] disabled:opacity-50 cursor-pointer"
                >
                  <span>&larr;</span>
                  <span>Voltar para opções</span>
                </button>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError(null)
                  }}
                  placeholder="voce@exemplo.com"
                  className="min-h-[44px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] shadow-inner outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium mb-1.5">
                  Senha
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (error) setError(null)
                    }}
                    placeholder="Sua senha"
                    className="min-h-[44px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] py-2.5 pl-3.5 pr-16 text-sm text-[var(--fg)] shadow-inner outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] transition hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)] cursor-pointer"
                  >
                    {showPassword ? 'Ocultar' : 'Ver'}
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto pt-1">
                {turnstileSiteKey ? (
                  <div ref={widgetContainerRef} className="min-h-[65px]" />
                ) : (
                  <p className="text-xs text-[var(--danger)]">
                    NEXT_PUBLIC_TURNSTILE_SITE_KEY não configurada no .env.local.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isBusy}
                className="min-h-[48px] w-full rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-fg)] shadow-lg shadow-[var(--accent)]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] hover:shadow-xl hover:shadow-[var(--accent)]/30 active:translate-y-0 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
              >
                {loadingEmail ? 'Entrando...' : 'Entrar'}
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-sm text-[var(--fg-muted)]">
            Ainda não tem conta?{' '}
            <Link href="/cadastro" className="font-semibold text-[var(--accent)] hover:underline">
              Criar conta
            </Link>
          </p>

          <p className="mt-5 border-t border-[var(--border)] pt-4 text-center text-xs leading-relaxed text-[var(--fg-muted)]">
            Ao entrar, você concorda com nossos{' '}
            <Link
              href="/termos"
              className="font-medium text-[var(--fg)] underline underline-offset-4 transition hover:text-[var(--accent)]"
            >
              Termos de Uso
            </Link>{' '}
            e{' '}
            <Link
              href="/privacidade"
              className="font-medium text-[var(--fg)] underline underline-offset-4 transition hover:text-[var(--accent)]"
            >
              Política de Privacidade
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  const mainRef = useRef<HTMLElement | null>(null)

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const el = mainRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100)
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100)
    el.style.setProperty('--mx', `${x}%`)
    el.style.setProperty('--my', `${y}%`)
  }

  return (
    <main
      ref={mainRef}
      onMouseMove={handleMouseMove}
      style={{ '--mx': '50%', '--my': '35%' } as React.CSSProperties}
      className="relative flex-1 flex items-center justify-center overflow-hidden px-4 py-8 sm:px-8 sm:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(600px circle at var(--mx) var(--my), color-mix(in srgb, var(--accent) 14%, transparent), transparent 65%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[26rem] w-[48rem] -translate-x-1/2 rounded-full bg-[var(--accent)]/15 blur-3xl animate-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-[var(--accent)]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] opacity-30 [mask-image:radial-gradient(ellipse_85%_80%_at_50%_50%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,var(--bg)_100%)] opacity-75"
      />

      <div className="relative z-10 flex w-full justify-center">
        <Suspense
          fallback={
            <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/90 p-6 sm:p-8 text-center font-mono text-sm text-[var(--fg-muted)] shadow-xl backdrop-blur-xl">
              Carregando...
            </div>
          }
        >
          <LoginFormContent />
        </Suspense>
      </div>
    </main>
  )
}
