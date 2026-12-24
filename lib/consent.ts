export type ConsentChoice = 'granted' | 'denied'

const CONSENT_KEY = 'aib-site-consent'
const CONSENT_CHANGE = 'aib-site-consent-change'
export const CONSENT_MAX_AGE_SECONDS = 180 * 24 * 60 * 60

let unsavedChoice: ConsentChoice | null = null
let bannerReopened = false

export function readConsentChoice(): ConsentChoice | null {
  try {
    const stored = JSON.parse(window.localStorage.getItem(CONSENT_KEY) ?? '{}')
    const valid = stored.choice === 'granted' || stored.choice === 'denied'
    const age = Date.now() - stored.savedAt
    if (valid && age < CONSENT_MAX_AGE_SECONDS * 1000) return stored.choice
  } catch {}
  return unsavedChoice
}

export function saveConsentChoice(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ choice, savedAt: Date.now() })
    )
    unsavedChoice = null
  } catch {
    unsavedChoice = choice
  }
  bannerReopened = false
  window.dispatchEvent(new Event(CONSENT_CHANGE))
}

export function reopenConsentBanner(): void {
  bannerReopened = true
  window.dispatchEvent(new Event(CONSENT_CHANGE))
}

export function isConsentBannerReopened(): boolean {
  return bannerReopened
}

export function subscribeConsent(onStoreChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_KEY || event.key === null) onStoreChange()
  }
  window.addEventListener('storage', onStorage)
  window.addEventListener(CONSENT_CHANGE, onStoreChange)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(CONSENT_CHANGE, onStoreChange)
  }
}
