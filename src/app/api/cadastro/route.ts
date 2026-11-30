import { NextResponse } from 'next/server'
import { createAdminSupabaseClient } from '@/lib/supabase/server'

interface CadastroBody {
  fullName?: unknown
  email?: unknown
  password?: unknown
  turnstileToken?: unknown
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isStrongPassword(password: string): boolean {
  return password.length >= 8 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password)
}

async function verifyTurnstile(token: string, remoteIp: string | null): Promise<boolean> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim()

  if (!secretKey) {
    console.error('[api/cadastro] TURNSTILE_SECRET_KEY ausente.')
    return false
  }

  const params = new URLSearchParams()
  params.set('secret', secretKey)
  params.set('response', token)
  if (remoteIp) {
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

  const ipHeader = request.headers.get('x-forwarded-for')
  const clientIp = ipHeader ? ipHeader.split(',')[0].trim() : null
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

  return NextResponse.json(
    { ok: true, message: 'Conta criada com sucesso.' },
    { status: 201 }
  )
}