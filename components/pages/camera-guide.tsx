import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/button-link'
import { aibGuideBody } from '@/lib/camera/bodies'
import { aibCopy } from '@/lib/camera/copy'
import { pageLeadClass, pageTitleClass } from '@/lib/styles'
import type { AibLocale } from '@/lib/locale'
import { pageMetadata } from '@/lib/metadata'

export function cameraGuideMetadata(locale: AibLocale): Metadata {
  const copy = aibCopy(locale)
  return pageMetadata({
    path: '/camera/guide',
    locale,
    title: copy.guide.title,
    description: copy.guide.description,
    card: 'camera',
  })
}

export function CameraGuidePage({ locale }: { locale: AibLocale }) {
  const copy = aibCopy(locale)
  const guideHtml = aibGuideBody(locale)

  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-4">
        <h1 className={pageTitleClass}>{copy.guide.heading}</h1>
        <p
          className={`${pageLeadClass} [&_strong]:font-semibold [&_strong]:text-aib-fg dark:[&_strong]:text-aib-fg-inverse`}
          dangerouslySetInnerHTML={{ __html: copy.guide.leadHtml }}
        />
        <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:flex-wrap sm:gap-3 [&_a]:w-full sm:[&_a]:w-auto">
          <ButtonLink
            href={copy.guide.pdfHref}
            download={copy.guide.pdfFilename}
            size="sm"
          >
            {copy.guide.downloadPdf}
          </ButtonLink>
          <ButtonLink
            href={copy.guide.pdfHref}
            external
            variant="secondary"
            size="sm"
          >
            {copy.guide.openPdf}
          </ButtonLink>
        </div>
      </header>

      <article
        className="aib-prose max-w-3xl"
        dangerouslySetInnerHTML={{ __html: guideHtml }}
      />
    </div>
  )
}
