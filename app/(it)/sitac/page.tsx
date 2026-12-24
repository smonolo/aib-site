import { SitacHomePage, sitacHomeMetadata } from '@/components/pages/sitac-home'

export const metadata = sitacHomeMetadata('it')

export default function Page() {
  return <SitacHomePage locale="it" />
}
