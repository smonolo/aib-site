import {
  CameraAccessibilityPage,
  cameraAccessibilityMetadata,
} from '@/components/pages/camera-accessibility'

export const metadata = cameraAccessibilityMetadata('it')

export default function Page() {
  return <CameraAccessibilityPage locale="it" />
}
