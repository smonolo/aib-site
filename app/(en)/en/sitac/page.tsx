import { SitacHomePage, sitacHomeMetadata } from '@/components/pages/sitac-home'

export const metadata = sitacHomeMetadata('en')

export default function Page() {
  return <SitacHomePage locale="en" />
}
