import {
  SitacPrivacyPage,
  sitacPrivacyMetadata,
} from '@/components/pages/sitac-privacy'

export const metadata = sitacPrivacyMetadata('en')

export default function Page() {
  return <SitacPrivacyPage locale="en" />
}
