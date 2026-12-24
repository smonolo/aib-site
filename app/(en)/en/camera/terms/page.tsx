import {
  CameraTermsPage,
  cameraTermsMetadata,
} from '@/components/pages/camera-terms'

export const metadata = cameraTermsMetadata('en')

export default function Page() {
  return <CameraTermsPage locale="en" />
}
