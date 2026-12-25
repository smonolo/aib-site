import { BrandPage, brandMetadata } from '@/components/pages/brand'

export const metadata = brandMetadata('en')

export default function Page() {
  return <BrandPage locale="en" />
}
