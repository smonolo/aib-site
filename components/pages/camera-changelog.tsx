import type { Metadata } from 'next'
import { aibChangelogBody } from '@/lib/camera/bodies'
import { aibCopy } from '@/lib/camera/copy'
import { pageLeadClass, pageTitleClass } from '@/lib/styles'
import type { AibLocale } from '@/lib/locale'
import { pageMetadata } from '@/lib/metadata'

export function cameraChangelogMetadata(locale: AibLocale): Metadata {
  const copy = aibCopy(locale)
  return pageMetadata({
    path: '/camera/changelog',
    locale,
    title: copy.changelog.title,
    description: copy.changelog.description,
    card: 'camera',
  })
}

export function CameraChangelogPage({ locale }: { locale: AibLocale }) {
  const copy = aibCopy(locale)
  const changelogHtml = aibChangelogBody(locale)

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-4">
        <h1 className={pageTitleClass}>{copy.changelog.heading}</h1>
        <p
          className={`${pageLeadClass} [&_strong]:font-semibold [&_strong]:text-aib-fg dark:[&_strong]:text-aib-fg-inverse`}
          dangerouslySetInnerHTML={{ __html: copy.changelog.leadHtml }}
        />
      </header>

      <article
        className="aib-prose max-w-3xl"
        dangerouslySetInnerHTML={{ __html: changelogHtml }}
      />
    </div>
  )
}
