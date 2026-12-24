import {
  SitacTermsPage,
  sitacTermsMetadata,
} from '@/components/pages/sitac-terms'

export const metadata = sitacTermsMetadata('it')

export default function Page() {
  return <SitacTermsPage locale="it" />
}
