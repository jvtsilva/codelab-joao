import { NextRequest, NextResponse } from 'next/server'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'

function extractAccessToken(req: NextRequest): string | null {
  const authHeader = req.headers.get('authorization')
  if (authHeader?.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim() || null
  }

  const allCookies = req.cookies.getAll()
  const authCookies = allCookies
    .filter((c) => c.name.startsWith('sb-') && c.name.includes('-auth-token'))
    .sort((a, b) => a.name.localeCompare(b.name))

  if (authCookies.length === 0) {
    return null
  }

  const combinedValue = authCookies.map((c) => c.value).join('')

  try {
    const parsed = JSON.parse(combinedValue)
    if (Array.isArray(parsed) && typeof parsed[0] === 'string') {
      return parsed[0]
    }
    if (parsed && typeof parsed === 'object' && typeof parsed.access_token === 'string') {
      return parsed.access_token
    }
  } catch {
    // Caso o cookie já seja uma string direta
  }

  return combinedValue || null
}

export async function DELETE(req: NextRequest) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    if (!supabaseUrl || !anonKey || !serviceRoleKey) {
      return NextResponse.json(
        { error: 'Configuração de serviço indisponível no servidor.' },
        { status: 500 }
      )
    }

    const accessToken = extractAccessToken(req)

    if (!accessToken) {
      return NextResponse.json({ error: 'Sessão não encontrada.' }, { status: 401 })
    }

    const userClient = createSupabaseClient(supabaseUrl, anonKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    const {
      data: { user },
      error: userError,
    } = await userClient.auth.getUser(accessToken)

    if (userError || !user) {
      return NextResponse.json({ error: 'Usuário não autenticado.' }, { status: 401 })
    }

    const adminClient = createSupabaseClient(supabaseUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    const [{ error: lessonsDeleteError }, { error: challengesDeleteError }] =
      await Promise.all([
        adminClient.from('user_progress').delete().eq('user_id', user.id),
        adminClient.from('challenge_progress').delete().eq('user_id', user.id),
      ])

    if (lessonsDeleteError || challengesDeleteError) {
      return NextResponse.json(
        {
          error:
            lessonsDeleteError?.message ||
            challengesDeleteError?.message ||
            'Não foi possível remover o progresso vinculado à conta.',
        },
        { status: 400 }
      )
    }

    const { error: deleteError } = await adminClient.auth.admin.deleteUser(user.id)

    if (deleteError) {
      return NextResponse.json(
        { error: deleteError.message || 'Não foi possível excluir a conta.' },
        { status: 400 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { error: 'Erro interno ao processar exclusão da conta.' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  return DELETE(req)
}
