export type AibLocale = 'it' | 'en'

const ENGLISH_PREFIX = /^\/en(?=\/|$)/

export function localeFromPath(pathname: string): AibLocale {
  return ENGLISH_PREFIX.test(pathname) ? 'en' : 'it'
}

export function pathWithoutLocale(pathname: string): string {
  return pathname.replace(ENGLISH_PREFIX, '') || '/'
}

export function aibLocaleHref(path: string, locale: AibLocale): string {
  if (locale === 'it') return path
  return path === '/' ? '/en' : `/en${path}`
}

export const LOCALE_LABELS: Record<AibLocale, string> = {
  it: 'Italiano',
  en: 'English',
}
