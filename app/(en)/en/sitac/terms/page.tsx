import {
  SitacTermsPage,
  sitacTermsMetadata,
} from '@/components/pages/sitac-terms'

export const metadata = sitacTermsMetadata('en')

export default function Page() {
  return <SitacTermsPage locale="en" />
}
