'use client'

import type { AibLocale } from '@/lib/locale'
import { SiteLocaleContext } from '@/lib/use-site-locale'

export function LocaleProvider({
  locale,
  children,
}: {
  locale: AibLocale
  children: React.ReactNode
}) {
  return <SiteLocaleContext value={locale}>{children}</SiteLocaleContext>
}
