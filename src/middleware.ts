import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || ''

function getSafeNextPath(rawNext: string | null): string {
  if (!rawNext) return '/dashboard'
  if (!rawNext.startsWith('/') || rawNext.startsWith('//') || rawNext.includes('\\')) {
    return '/dashboard'
  }
  return rawNext
}

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request,
  })

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('[middleware] Variáveis de ambiente do Supabase ausentes.')
    return response
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({
          request,
        })
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        )
      },
    },
  })

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const pathname = request.nextUrl.pathname

  if (pathname.startsWith('/dashboard') && !user) {
    const requestedPath = `${pathname}${request.nextUrl.search}`
    const safeNext = getSafeNextPath(requestedPath)
    const loginUrl = new URL('/login', request.url)
    if (safeNext !== '/dashboard') {
      loginUrl.searchParams.set('next', safeNext)
    }
    return NextResponse.redirect(loginUrl)
  }

  if ((pathname === '/login' || pathname === '/cadastro') && user) {
    const dashboardUrl = new URL('/dashboard', request.url)
    return NextResponse.redirect(dashboardUrl)
  }

  return response
}

export const config = {
  matcher: ['/dashboard', '/dashboard/:path*', '/login', '/cadastro'],
}
