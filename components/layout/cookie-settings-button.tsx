'use client'

import { reopenConsentBanner } from '@/lib/consent'

export function CookieSettingsButton({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <button type="button" className={className} onClick={reopenConsentBanner}>
      {children}
    </button>
  )
}
