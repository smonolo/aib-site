import { BrandPage, brandMetadata } from '@/components/pages/brand'

export const metadata = brandMetadata('it')

export default function Page() {
  return <BrandPage locale="it" />
}
