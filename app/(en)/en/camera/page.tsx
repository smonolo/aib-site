import {
  CameraHomePage,
  cameraHomeMetadata,
} from '@/components/pages/camera-home'

export const metadata = cameraHomeMetadata('en')

export default function Page() {
  return <CameraHomePage locale="en" />
}
