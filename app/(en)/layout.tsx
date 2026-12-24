import { RootDocument } from '@/app/root-document'
import { rootMetadata } from '@/lib/metadata'

export { viewport } from '@/lib/metadata'
export const metadata = rootMetadata('en')

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <RootDocument locale="en">{children}</RootDocument>
}
