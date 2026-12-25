import type { Metadata } from 'next'
import { NotFoundPage } from '@/components/layout/not-found-page'
import { RootDocument } from '@/app/root-document'
import { rootMetadata } from '@/lib/metadata'

export { viewport } from '@/lib/metadata'
export const metadata: Metadata = {
  ...rootMetadata('it'),
  title: '404 · OpenAIB',
}

export default function GlobalNotFound() {
  return (
    <RootDocument locale="it">
      <NotFoundPage />
    </RootDocument>
  )
}
