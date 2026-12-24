import {
  SitacPrivacyPage,
  sitacPrivacyMetadata,
} from '@/components/pages/sitac-privacy'

export const metadata = sitacPrivacyMetadata('it')

export default function Page() {
  return <SitacPrivacyPage locale="it" />
}
