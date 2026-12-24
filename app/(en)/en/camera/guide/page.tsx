import {
  CameraGuidePage,
  cameraGuideMetadata,
} from '@/components/pages/camera-guide'

export const metadata = cameraGuideMetadata('en')

export default function Page() {
  return <CameraGuidePage locale="en" />
}
