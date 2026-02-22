import { NextResponse } from 'next/server'

const MAINTENANCE_MODE = true
const ALLOWED_IPS = ['176.168.194.26']
const WP_LOGIN_KEY = 'h1z1s868sk56edkskdjdlfo863dmdqpdefrxtwjkdjf'

export function middleware(request) {
  // Rediriger l'URL de login WordPress directement
  if (request.nextUrl.search.includes(WP_LOGIN_KEY)) {
    return NextResponse.rewrite(new URL('http://headless-wordpress-1:80' + request.nextUrl.pathname + request.nextUrl.search))
  }

  if (!MAINTENANCE_MODE) return NextResponse.next()

  const ip = request.headers.get('x-forwarded-for') ?? ''
  const isAllowed = ALLOWED_IPS.some(allowed => ip.includes(allowed))

  if (isAllowed) return NextResponse.next()

  const url = request.nextUrl.clone()
  if (url.pathname === '/maintenance') return NextResponse.next()

  url.pathname = '/maintenance'
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}

