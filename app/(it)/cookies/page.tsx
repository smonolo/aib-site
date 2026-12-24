import { CookiesPage, cookiesMetadata } from '@/components/pages/cookies'

export const metadata = cookiesMetadata('it')

export default function Page() {
  return <CookiesPage locale="it" />
}
