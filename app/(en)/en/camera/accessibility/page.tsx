import {
  CameraAccessibilityPage,
  cameraAccessibilityMetadata,
} from '@/components/pages/camera-accessibility'

export const metadata = cameraAccessibilityMetadata('en')

export default function Page() {
  return <CameraAccessibilityPage locale="en" />
}
