import { NextResponse } from 'next/server'
import { createAdminSupabaseClient } from '@/lib/supabase/server'

interface CadastroBody {
  fullName?: unknown
  email?: unknown
  password?: unknown
  turnstileToken?: unknown
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Limite ideal: até 3 contas criadas com sucesso por IP a cada 6 horas
const SIGNUP_WINDOW_SECONDS = 6 * 60 * 60
const SIGNUP_WINDOW_MS = SIGNUP_WINDOW_SECONDS * 1000
const MAX_ACCOUNTS_PER_IP = 3

// Fallback em memória caso Upstash Redis não esteja configurado
const memorySignupsMap = new Map<string, number[]>()

function isStrongPassword(password: string): boolean {
  return password.length >= 8 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password)
}

function getClientIp(request: Request): string {
  const vercelForwarded = request.headers.get('x-vercel-forwarded-for')
  const forwardedFor = request.headers.get('x-forwarded-for')
  const realIp = request.headers.get('x-real-ip')

  const raw =
    vercelForwarded?.split(',')[0].trim() ||
    forwardedFor?.split(',')[0].trim() ||
    realIp?.trim()

  return raw || 'unknown-ip'
}

function getUpstashConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim()
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  if (!url || !token) return null
  return { url: url.replace(/\/+$/, ''), token }
}

function pruneMemoryTimestamps(ip: string, now: number): number[] {
  const cutoff = now - SIGNUP_WINDOW_MS
  const valid = (memorySignupsMap.get(ip) ?? []).filter((ts) => ts > cutoff)

  if (valid.length === 0) {
    memorySignupsMap.delete(ip)
  } else {
    memorySignupsMap.set(ip, valid)
  }

  return valid
}

async function isIpRateLimited(ip: string): Promise<boolean> {
  const upstash = getUpstashConfig()
  const key = `ratelimit:cadastro:${ip}`

  if (upstash) {
    try {
      const res = await fetch(`${upstash.url}/get/${encodeURIComponent(key)}`, {
        headers: { Authorization: `Bearer ${upstash.token}` },
        cache: 'no-store',
      })

      if (res.ok) {
        const data = (await res.json()) as { result?: string | number | null }
        const currentCount = Number(data.result ?? 0)
        return Number.isFinite(currentCount) && currentCount >= MAX_ACCOUNTS_PER_IP
      }
    } catch (err) {
      console.error('[api/cadastro] Erro ao consultar rate limit no Upstash:', err)
    }
  }

  const valid = pruneMemoryTimestamps(ip, Date.now())
  return valid.length >= MAX_ACCOUNTS_PER_IP
}

async function recordSuccessfulSignup(ip: string): Promise<void> {
  const upstash = getUpstashConfig()
  const key = `ratelimit:cadastro:${ip}`

  if (upstash) {
    try {
      const incrRes = await fetch(`${upstash.url}/incr/${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${upstash.token}` },
        cache: 'no-store',
      })

      if (incrRes.ok) {
        const incrData = (await incrRes.json()) as { result?: number }
        if (incrData.result === 1) {
          await fetch(
            `${upstash.url}/expire/${encodeURIComponent(key)}/${SIGNUP_WINDOW_SECONDS}`,
            {
              method: 'POST',
              headers: { Authorization: `Bearer ${upstash.token}` },
              cache: 'no-store',
            }
          )
        }
        return
      }
    } catch (err) {
      console.error('[api/cadastro] Erro ao registrar rate limit no Upstash:', err)
    }
  }

  const now = Date.now()
  const valid = pruneMemoryTimestamps(ip, now)
  valid.push(now)
  memorySignupsMap.set(ip, valid)
}

async function verifyTurnstile(token: string, remoteIp: string): Promise<boolean> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim()

  if (!secretKey) {
    console.error('[api/cadastro] TURNSTILE_SECRET_KEY ausente.')
    return false
  }

  const params = new URLSearchParams()
  params.set('secret', secretKey)
  params.set('response', token)
  if (remoteIp !== 'unknown-ip') {
    params.set('remoteip', remoteIp)
  }

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
      cache: 'no-store',
    })

    if (!res.ok) return false

    const json = (await res.json()) as { success?: boolean }
    return Boolean(json.success)
  } catch (err) {
    console.error('[api/cadastro] Falha ao consultar Turnstile:', err)
    return false
  }
}

export async function POST(request: Request) {
  let payload: CadastroBody

  try {
    payload = (await request.json()) as CadastroBody
  } catch {
    return NextResponse.json({ error: 'Formato de requisição inválido.' }, { status: 400 })
  }

  const fullName = typeof payload.fullName === 'string' ? payload.fullName.trim() : ''
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : ''
  const password = typeof payload.password === 'string' ? payload.password : ''
  const turnstileToken =
    typeof payload.turnstileToken === 'string' ? payload.turnstileToken.trim() : ''

  if (fullName.length < 2 || fullName.length > 100) {
    return NextResponse.json(
      { error: 'O nome deve ter entre 2 e 100 caracteres.' },
      { status: 400 }
    )
  }

  if (!email || email.length > 180 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: 'Informe um endereço de e-mail válido.' }, { status: 400 })
  }

  if (!isStrongPassword(password)) {
    return NextResponse.json(
      { error: 'A senha deve ter pelo menos 8 caracteres, incluindo letra e número.' },
      { status: 400 }
    )
  }

  if (!turnstileToken) {
    return NextResponse.json(
      { error: 'Complete a verificação anti-robô (Turnstile).' },
      { status: 400 }
    )
  }

  const clientIp = getClientIp(request)

  if (await isIpRateLimited(clientIp)) {
    return NextResponse.json(
      {
        error:
          'Limite de criação de contas atingido para este endereço. Tente novamente em algumas horas.',
      },
      { status: 429 }
    )
  }

  const turnstileOk = await verifyTurnstile(turnstileToken, clientIp)

  if (!turnstileOk) {
    return NextResponse.json(
      { error: 'Verificação anti-robô inválida ou expirada. Tente novamente.' },
      { status: 400 }
    )
  }

  let admin
  try {
    admin = createAdminSupabaseClient()
  } catch (err) {
    console.error('[api/cadastro] Erro ao inicializar cliente admin:', err)
    return NextResponse.json({ error: 'Configuração do servidor incompleta.' }, { status: 500 })
  }

  const { data: created, error: createError } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  })

  if (createError || !created.user) {
    const msg = (createError?.message ?? '').toLowerCase()
    if (msg.includes('already') || msg.includes('exists') || msg.includes('registered')) {
      return NextResponse.json({ error: 'Este e-mail já está em uso.' }, { status: 409 })
    }

    console.error('[api/cadastro] Erro ao criar usuário no Auth:', createError?.message)
    return NextResponse.json({ error: 'Não foi possível criar a conta.' }, { status: 400 })
  }

  const userId = created.user.id
  const now = new Date().toISOString()

  const { error: profileError } = await admin
    .from('profiles')
    .upsert(
      {
        id: userId,
        full_name: fullName,
        created_at: now,
        updated_at: now,
      },
      { onConflict: 'id' }
    )

  if (profileError) {
    console.error('[api/cadastro] Falha ao salvar em public.profiles:', {
      code: profileError.code,
      message: profileError.message,
      details: profileError.details,
      hint: profileError.hint,
    })

    await admin.auth.admin.deleteUser(userId)
    return NextResponse.json(
      { error: 'Erro ao inicializar o perfil do usuário.' },
      { status: 500 }
    )
  }

  await recordSuccessfulSignup(clientIp)

  return NextResponse.json(
    { ok: true, message: 'Conta criada com sucesso.' },
    { status: 201 }
  )
}