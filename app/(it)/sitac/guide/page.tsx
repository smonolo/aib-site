import {
  SitacGuidePage,
  sitacGuideMetadata,
} from '@/components/pages/sitac-guide'

export const metadata = sitacGuideMetadata('it')

export default function Page() {
  return <SitacGuidePage locale="it" />
}
