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

function sanitizePreview(value: string, fallback: string, maxLen = 28): string {
  const clean = value.replace(/[\r\n]+/g, ' ').trim()
  if (!clean) return fallback
  return clean.length > maxLen ? `${clean.slice(0, maxLen)}...` : clean
}

function CadastroFormContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const nextPath = getSafeNextPath(searchParams.get('next'))
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || ''

  const [mode, setMode] = useState<'options' | 'email'>('options')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')

  const [checkingSession, setCheckingSession] = useState(true)
  const [loadingGoogle, setLoadingGoogle] = useState(false)
  const [loadingEmail, setLoadingEmail] = useState(false)
  const [error, setError] = useState<string | null>(null)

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

  async function handleGoogleSignUp() {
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
        setError('Não foi possível iniciar o cadastro com Google. Tente novamente.')
        setLoadingGoogle(false)
      }
    } catch {
      setError('Erro de conexão ao tentar cadastrar com Google.')
      setLoadingGoogle(false)
    }
  }

  const hasMinLength = password.length >= 8
  const hasLetter = /[a-zA-Z]/.test(password)
  const hasNumber = /[0-9]/.test(password)
  const passwordsMatch = password.length > 0 && password === confirmPassword
  const passwordValid = hasMinLength && hasLetter && hasNumber

  async function handleEmailSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (loadingEmail) return
    setError(null)

    const trimmedName = fullName.trim()
    const normalizedEmail = email.trim().toLowerCase()

    if (trimmedName.length < 2) {
      setError('Informe seu nome completo (mínimo de 2 caracteres).')
      return
    }

    if (!passwordValid) {
      setError('A senha precisa ter pelo menos 8 caracteres, com letra e número.')
      return
    }

    if (password !== confirmPassword) {
      setError('As senhas não coincidem.')
      return
    }

    if (!acceptedTerms) {
      setError('Você precisa concordar com os Termos de Uso e a Política de Privacidade.')
      return
    }

    if (!turnstileToken) {
      setError('Conclua a verificação de segurança antes de continuar.')
      return
    }

    setLoadingEmail(true)

    try {
      const response = await fetch('/api/cadastro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: trimmedName,
          email: normalizedEmail,
          password,
          acceptedTerms,
          turnstileToken,
        }),
      })

      const data = (await response.json()) as { error?: string }

      if (!response.ok) {
        setError(data.error || 'Não foi possível criar sua conta.')
        resetTurnstile()
        return
      }

      const supabase = createClient()
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      })

      setPassword('')
      setConfirmPassword('')
      setTurnstileToken('')

      if (signInError) {
        router.replace('/login?cadastro=ok')
        return
      }

      router.replace(nextPath)
      router.refresh()
    } catch {
      setError('Erro de conexão ao tentar cadastrar. Tente novamente.')
      resetTurnstile()
    } finally {
      setLoadingEmail(false)
    }
  }

  if (checkingSession) {
    return (
      <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 text-center font-mono text-sm text-[var(--fg-muted)] shadow-2xl">
        <span className="inline-flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
          <span>verificando sessão...</span>
        </span>
      </div>
    )
  }

  const isBusy = loadingGoogle || loadingEmail
  const previewName = sanitizePreview(fullName, 'Novo Estudante')
  const previewEmail = sanitizePreview(email.toLowerCase(), 'estudante@codelab.dev', 32)

  return (
    <div className="grid w-full max-w-md lg:max-w-5xl items-center gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="hidden lg:block lg:col-span-6 space-y-4">
        <div className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-xl transition-transform duration-150 hover:-translate-y-0.5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[var(--accent)]/20 blur-3xl opacity-75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-[var(--accent)]/15 blur-3xl"
          />

          <div className="relative flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-rose-500/80 transition-transform duration-150 group-hover:scale-110" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80 transition-transform duration-150 group-hover:scale-110" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80 transition-transform duration-150 group-hover:scale-110" />
            </div>

            <span className="font-mono text-xs text-[var(--fg-muted)]">
              codelab/
              <span className="text-[var(--fg)]">
                {mode === 'email' ? 'signup-email.ts' : 'signup-gateway.ts'}
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              ready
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
                  <span className="text-[var(--accent)]">const</span>{' '}
                  <span className="text-[var(--fg)]">aluno</span> = {'{'}
                </p>
                <p className="text-[var(--fg-muted)] pl-4">
                  nome: <span className="text-amber-400">&apos;{previewName}&apos;</span>,
                </p>
                <p className="text-[var(--fg-muted)] pl-4">
                  email: <span className="text-sky-400">&apos;{previewEmail}&apos;</span>,
                </p>
                <p className="text-[var(--fg-muted)] pl-4">
                  metodo: <span className="text-emerald-400">&apos;{mode}&apos;</span>
                  <span
                    aria-hidden="true"
                    className="ml-1.5 inline-block h-3.5 w-2 translate-y-0.5 bg-[var(--accent)]"
                  />
                </p>
                <p className="text-[var(--fg-muted)]">{'}'}</p>
              </div>
            </div>
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 sm:px-6 font-mono text-[11px] text-[var(--fg-muted)]">
            <span>Aulas · Desafios · Progresso</span>
            <span className="text-[var(--accent)]">destino: {nextPath}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
              Aulas
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[var(--fg)]">
              Trilha salva
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
              Desafios
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[var(--accent)]">
              Código prático
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
              Acesso
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[var(--fg)]">
              100% gratuito
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 relative group/card">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[var(--accent)]/40 via-[var(--accent)]/10 to-[var(--accent)]/35 blur-xl opacity-75"
        />

        <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-7 shadow-2xl">
          <div className="mb-6 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] transition-transform duration-150 hover:border-[var(--accent)]"
              >
                <span>&larr;</span>
                <span>Codelab João</span>
              </Link>

              <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
                Criar conta
              </h1>
              <p className="mt-1 text-sm leading-relaxed text-[var(--fg-muted)]">
                Salve seu progresso nas aulas, desafios e laboratórios práticos.
              </p>
            </div>

            <div className="shrink-0">
              <ThemeToggle />
            </div>
          </div>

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
                onClick={handleGoogleSignUp}
                disabled={isBusy}
                className="flex min-h-[48px] w-full items-center justify-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm font-semibold text-[var(--fg)] shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)] hover:shadow-md active:translate-y-0 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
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
                <span>{loadingGoogle ? 'Conectando ao Google...' : 'Cadastrar com Google'}</span>
              </button>

              <div className="relative flex items-center py-1.5">
                <div className="flex-grow border-t border-[var(--border)]" />
                <span className="mx-3 rounded-full border border-[var(--border)]/80 bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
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
                className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-fg)] shadow-lg shadow-[var(--accent)]/20 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] hover:shadow-xl hover:shadow-[var(--accent)]/30 active:translate-y-0 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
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
                <span>Cadastrar com e-mail</span>
              </button>

              <p className="pt-3 text-center text-xs leading-relaxed text-[var(--fg-muted)]">
                Ao continuar, você concorda com nossos{' '}
                <Link
                  href="/termos"
                  className="font-medium text-[var(--fg)] underline underline-offset-4 hover:text-[var(--accent)]"
                >
                  Termos de Uso
                </Link>{' '}
                e{' '}
                <Link
                  href="/privacidade"
                  className="font-medium text-[var(--fg)] underline underline-offset-4 hover:text-[var(--accent)]"
                >
                  Política de Privacidade
                </Link>
                .
              </p>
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
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent)] disabled:opacity-50 cursor-pointer"
                >
                  <span>&larr;</span>
                  <span>Voltar para opções</span>
                </button>
              </div>

              <div>
                <label htmlFor="fullName" className="block text-sm font-medium mb-1.5">
                  Nome completo
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  autoFocus
                  required
                  maxLength={100}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value)
                    if (error) setError(null)
                  }}
                  placeholder="Seu nome"
                  className="min-h-[44px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] shadow-inner outline-none transition-[border-color,box-shadow] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                />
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
                  required
                  maxLength={180}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError(null)
                  }}
                  placeholder="voce@exemplo.com"
                  className="min-h-[44px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] shadow-inner outline-none transition-[border-color,box-shadow] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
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
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (error) setError(null)
                    }}
                    placeholder="Mínimo 8 caracteres (letras e números)"
                    className="min-h-[44px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] py-2.5 pl-3.5 pr-16 text-sm text-[var(--fg)] shadow-inner outline-none transition-[border-color,box-shadow] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)] cursor-pointer"
                  >
                    {showPassword ? 'Ocultar' : 'Ver'}
                  </button>
                </div>

                {password.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2 font-mono text-[11px]">
                    <span
                      className={`rounded-md border px-2 py-0.5 ${
                        hasMinLength
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                          : 'border-[var(--border)] text-[var(--fg-muted)]'
                      }`}
                    >
                      8+ chars
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 ${
                        hasLetter
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                          : 'border-[var(--border)] text-[var(--fg-muted)]'
                      }`}
                    >
                      letra
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 ${
                        hasNumber
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                          : 'border-[var(--border)] text-[var(--fg-muted)]'
                      }`}
                    >
                      número
                    </span>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium mb-1.5">
                  Confirmar senha
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value)
                      if (error) setError(null)
                    }}
                    placeholder="Repita a senha"
                    className="min-h-[44px] w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] py-2.5 pl-3.5 pr-16 text-sm text-[var(--fg)] shadow-inner outline-none transition-[border-color,box-shadow] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                  />
                  <button
                    type="button"
                    aria-label={
                      showConfirmPassword ? 'Ocultar confirmação de senha' : 'Mostrar confirmação de senha'
                    }
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)] cursor-pointer"
                  >
                    {showConfirmPassword ? 'Ocultar' : 'Ver'}
                  </button>
                </div>

                {confirmPassword.length > 0 && (
                  <p
                    className={`mt-1.5 font-mono text-[11px] ${
                      passwordsMatch ? 'text-emerald-500' : 'text-[var(--danger)]'
                    }`}
                  >
                    {passwordsMatch ? '✓ As senhas coincidem' : '✕ As senhas ainda não coincidem'}
                  </p>
                )}
              </div>

              <label className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-[var(--fg-muted)] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => {
                    setAcceptedTerms(e.target.checked)
                    if (error) setError(null)
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-[var(--border)] accent-[var(--accent)]"
                />
                <span>
                  Li e concordo com os{' '}
                  <Link
                    href="/termos"
                    className="font-medium text-[var(--fg)] underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    Termos de Uso
                  </Link>{' '}
                  e a{' '}
                  <Link
                    href="/privacidade"
                    className="font-medium text-[var(--fg)] underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    Política de Privacidade
                  </Link>{' '}
                  (LGPD).
                </span>
              </label>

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
                className="min-h-[48px] w-full rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-fg)] shadow-lg shadow-[var(--accent)]/20 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] hover:shadow-xl hover:shadow-[var(--accent)]/30 active:translate-y-0 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
              >
                {loadingEmail ? 'Criando conta...' : 'Criar conta gratuita'}
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-sm text-[var(--fg-muted)]">
            Já tem conta?{' '}
            <Link href="/login" className="font-semibold text-[var(--accent)] hover:underline">
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function CadastroPage() {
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
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(620px circle at var(--mx) var(--my), color-mix(in srgb, var(--accent) 14%, transparent), transparent 65%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[26rem] w-[48rem] -translate-x-1/2 rounded-full bg-[var(--accent)]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-[var(--accent)]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/6 h-72 w-72 rounded-full bg-[var(--accent)]/10 blur-3xl"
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
            <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 text-center font-mono text-sm text-[var(--fg-muted)] shadow-xl">
              Carregando...
            </div>
          }
        >
          <CadastroFormContent />
        </Suspense>
      </div>
    </main>
  )
}
