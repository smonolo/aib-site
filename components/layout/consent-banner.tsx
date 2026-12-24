'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { saveConsentChoice, type ConsentChoice } from '@/lib/consent'
import { aibLocaleHref } from '@/lib/locale'
import { shellClass } from '@/lib/styles'
import { uiCopy } from '@/lib/ui-copy'
import { useConsentBannerReopened, useConsentChoice } from '@/lib/use-consent'
import { useSiteLocale } from '@/lib/use-site-locale'
import { cn } from '@/lib/utils'

function ConsentBannerPanel({
  choice,
  reopened,
}: {
  choice: ConsentChoice | null
  reopened: boolean
}) {
  const locale = useSiteLocale()
  const copy = uiCopy(locale).consent
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!reopened) return
    const opener = document.activeElement
    panelRef.current?.focus({ preventScroll: true })
    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [reopened])

  return (
    <section
      ref={panelRef}
      tabIndex={-1}
      data-consent-banner
      aria-labelledby="consent-heading"
      className="sticky bottom-0 z-40 border-t border-aib-border-strong bg-aib-surface pb-[env(safe-area-inset-bottom)] text-aib-fg outline-none dark:border-aib-border-dark dark:bg-aib-surface-dark dark:text-aib-fg-inverse"
    >
      <div
        className={cn(
          shellClass,
          'flex max-h-[60dvh] flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between md:gap-10'
        )}
      >
        <div className="min-h-0 max-w-2xl overflow-y-auto md:max-h-[calc(60dvh-2rem)]">
          <h2 id="consent-heading" className="text-[0.9375rem] font-semibold">
            {copy.title}
          </h2>
          <p className="mt-1 text-[0.875rem] leading-relaxed text-aib-muted dark:text-aib-muted-dark">
            {copy.body}{' '}
            <Link href={aibLocaleHref('/cookies', locale)} className="aib-link">
              {copy.details}
            </Link>
            {choice ? ` ${copy.current[choice]}` : null}
          </p>
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-2">
          <Button size="sm" onClick={() => saveConsentChoice('denied')}>
            {copy.reject}
          </Button>
          <Button size="sm" onClick={() => saveConsentChoice('granted')}>
            {copy.accept}
          </Button>
        </div>
      </div>
    </section>
  )
}

export function ConsentBanner() {
  const choice = useConsentChoice()
  const reopened = useConsentBannerReopened()

  if (choice === undefined || (choice !== null && !reopened)) return null

  return <ConsentBannerPanel choice={choice} reopened={reopened} />
}
