import {
  CameraHomePage,
  cameraHomeMetadata,
} from '@/components/pages/camera-home'

export const metadata = cameraHomeMetadata('it')

export default function Page() {
  return <CameraHomePage locale="it" />
}
