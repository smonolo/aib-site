import {
  CameraPrivacyPage,
  cameraPrivacyMetadata,
} from '@/components/pages/camera-privacy'

export const metadata = cameraPrivacyMetadata('en')

export default function Page() {
  return <CameraPrivacyPage locale="en" />
}
