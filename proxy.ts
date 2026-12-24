import { NextResponse, type NextRequest } from 'next/server'
import { aibLocaleHref, pathWithoutLocale } from '@/lib/locale'

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone()
  if (url.searchParams.get('lang') === 'en') {
    url.pathname = aibLocaleHref(pathWithoutLocale(url.pathname), 'en')
  }
  url.searchParams.delete('lang')
  return NextResponse.redirect(url, 308)
}

export const config = {
  matcher: [
    {
      source: '/((?!_next|.*\\..*).*)',
      has: [{ type: 'query', key: 'lang' }],
    },
  ],
}
