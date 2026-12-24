import {
  SitacGuidePage,
  sitacGuideMetadata,
} from '@/components/pages/sitac-guide'

export const metadata = sitacGuideMetadata('en')

export default function Page() {
  return <SitacGuidePage locale="en" />
}
