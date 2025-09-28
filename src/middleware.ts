import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'

export function middleware(request: NextRequest) {
  // Пропускаем GET запросы к /api/products (публичные)
  if (request.method === 'GET' && request.nextUrl.pathname === '/api/products') {
    return NextResponse.next()
  }

  const token = request.headers.get('authorization')?.replace('Bearer ', '')
  
  if (!token) {
    return NextResponse.json(
      { error: 'Токен не предоставлен' },
      { status: 401 }
    )
  }

  const payload = verifyToken(token)
  
  if (!payload) {
    return NextResponse.json(
      { error: 'Недействительный токен' },
      { status: 401 }
    )
  }

  // Добавляем информацию о пользователе в заголовки
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-user-id', payload.userId)
  requestHeaders.set('x-user-email', payload.email)

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}

export const config = {
  matcher: [
    // Временно отключаем middleware для /api/products
    // '/api/products',
    // '/api/products/:path*',
    '/api/orders/:path*',
    '/api/profile/:path*'
  ]
}
