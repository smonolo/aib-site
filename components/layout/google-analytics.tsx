'use client'

import Script from 'next/script'
import { useEffect } from 'react'
import { CONSENT_MAX_AGE_SECONDS } from '@/lib/consent'
import { GA_COOKIES, GA_MEASUREMENT_ID } from '@/lib/site'
import { useConsentChoice } from '@/lib/use-consent'

function clearAnalyticsCookies() {
  for (const name of GA_COOKIES) {
    document.cookie = `${name}=; path=/; max-age=0`
  }
}

export function GoogleAnalytics() {
  const choice = useConsentChoice()

  useEffect(() => {
    if (choice === undefined) return
    Object.assign(window, {
      [`ga-disable-${GA_MEASUREMENT_ID}`]: choice !== 'granted',
    })
    if (choice !== 'granted') clearAnalyticsCookies()
  }, [choice])

  if (choice !== 'granted') return null

  return (
    <>
      <Script
        id="google-tag"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', {
  cookie_domain: 'none',
  cookie_expires: ${CONSENT_MAX_AGE_SECONDS},
  allow_google_signals: false,
  allow_ad_personalization_signals: false
});`}
      </Script>
    </>
  )
}
