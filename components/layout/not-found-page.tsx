'use client'

import { useSyncExternalStore } from 'react'
import { LocaleProvider } from '@/components/layout/locale-provider'
import { NotFoundContent } from '@/components/layout/not-found-content'
import { ProductShell } from '@/components/layout/product-shell'
import { localeFromPath, type AibLocale } from '@/lib/locale'

const subscribeNever = () => () => {}

export function NotFoundPage() {
  const locale = useSyncExternalStore<AibLocale>(
    subscribeNever,
    () => localeFromPath(window.location.pathname),
    () => 'it'
  )

  return (
    <LocaleProvider locale={locale}>
      <div lang={locale} className="contents">
        <ProductShell>
          <NotFoundContent />
        </ProductShell>
      </div>
    </LocaleProvider>
  )
}
