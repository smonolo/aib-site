import { RootDocument } from '@/app/root-document'
import { rootMetadata } from '@/lib/metadata'

export { viewport } from '@/lib/metadata'
export const metadata = rootMetadata('it')

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <RootDocument locale="it">{children}</RootDocument>
}
