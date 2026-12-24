'use client'

import { useSyncExternalStore } from 'react'
import {
  isConsentBannerReopened,
  readConsentChoice,
  subscribeConsent,
  type ConsentChoice,
} from '@/lib/consent'

export function useConsentChoice(): ConsentChoice | null | undefined {
  return useSyncExternalStore<ConsentChoice | null | undefined>(
    subscribeConsent,
    readConsentChoice,
    () => undefined
  )
}

export function useConsentBannerReopened(): boolean {
  return useSyncExternalStore(
    subscribeConsent,
    isConsentBannerReopened,
    () => false
  )
}
