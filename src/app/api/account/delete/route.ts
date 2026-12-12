import { NextRequest, NextResponse } from 'next/server'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { createServerSupabaseClient } from '@/lib/supabase/server'

interface DeleteAccountBody {
  confirm?: unknown
}

function extractBearerToken(req: NextRequest): string | null {
  const authHeader = req.headers.get('authorization')
  if (!authHeader?.toLowerCase().startsWith('bearer ')) {
    return null
  }
  const token = authHeader.slice(7).trim()
  return token || null
}

export async function DELETE(req: NextRequest) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()

    if (!supabaseUrl || !anonKey || !serviceRoleKey) {
      console.error('[api/conta] Variáveis do Supabase ausentes.')
      return NextResponse.json(
        { error: 'Configuração de serviço indisponível no servidor.' },
        { status: 500 }
      )
    }

    let body: DeleteAccountBody = {}
    try {
      body = (await req.json()) as DeleteAccountBody
    } catch {
      // Corpo vazio é aceito se não exigir JSON, mas checamos confirm abaixo
    }

    if (body.confirm !== true) {
      return NextResponse.json(
        { error: 'Confirmação explícita necessária para excluir a conta.' },
        { status: 400 }
      )
    }

    let authenticatedUserId: string | null = null

    const bearerToken = extractBearerToken(req)
    if (bearerToken) {
      const userClient = createSupabaseClient(supabaseUrl, anonKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      })

      const {
        data: { user },
        error: userError,
      } = await userClient.auth.getUser(bearerToken)

      if (!userError && user) {
        authenticatedUserId = user.id
      }
    }

    if (!authenticatedUserId) {
      const serverSupabase = await createServerSupabaseClient()
      const {
        data: { user },
        error: sessionUserError,
      } = await serverSupabase.auth.getUser()

      if (!sessionUserError && user) {
        authenticatedUserId = user.id
      }
    }

    if (!authenticatedUserId) {
      return NextResponse.json({ error: 'Usuário não autenticado.' }, { status: 401 })
    }

    const adminClient = createSupabaseClient(supabaseUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    const { error: deleteError } = await adminClient.auth.admin.deleteUser(authenticatedUserId)

    if (deleteError) {
      console.error('[api/conta] Falha ao excluir usuário:', deleteError.message)
      return NextResponse.json(
        { error: 'Não foi possível excluir a conta.' },
        { status: 400 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[api/conta] Erro interno na exclusão:', err)
    return NextResponse.json(
      { error: 'Erro interno ao processar exclusão da conta.' },
      { status: 500 }
    )
  }
}
