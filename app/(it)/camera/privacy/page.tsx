import {
  CameraPrivacyPage,
  cameraPrivacyMetadata,
} from '@/components/pages/camera-privacy'

export const metadata = cameraPrivacyMetadata('it')

export default function Page() {
  return <CameraPrivacyPage locale="it" />
}
