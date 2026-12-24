import {
  CameraChangelogPage,
  cameraChangelogMetadata,
} from '@/components/pages/camera-changelog'

export const metadata = cameraChangelogMetadata('it')

export default function Page() {
  return <CameraChangelogPage locale="it" />
}
