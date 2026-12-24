import {
  CameraChangelogPage,
  cameraChangelogMetadata,
} from '@/components/pages/camera-changelog'

export const metadata = cameraChangelogMetadata('en')

export default function Page() {
  return <CameraChangelogPage locale="en" />
}
