import {
  CameraTermsPage,
  cameraTermsMetadata,
} from '@/components/pages/camera-terms'

export const metadata = cameraTermsMetadata('it')

export default function Page() {
  return <CameraTermsPage locale="it" />
}
