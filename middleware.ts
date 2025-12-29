import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Public routes - allow without authentication
  const publicRoutes = ['/', '/login', '/about', '/contact', '/demo', '/pricing']
  if (publicRoutes.includes(pathname) || pathname.startsWith('/api/')) {
    return NextResponse.next()
  }

  // For now, allow all routes (authentication will be handled client-side)
  // In production, implement proper server-side auth checking
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
}
