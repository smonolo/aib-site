import {
  CameraGuidePage,
  cameraGuideMetadata,
} from '@/components/pages/camera-guide'

export const metadata = cameraGuideMetadata('it')

export default function Page() {
  return <CameraGuidePage locale="it" />
}
