import type { Metadata } from 'next'
import Link from 'next/link'
import { ButtonLink } from '@/components/ui/button-link'
import { inlineMarkdown } from '@/lib/markdown-inline'
import { aibSitacCopy } from '@/lib/sitac/copy'
import { SITAC_APP_URL } from '@/lib/site'
import {
  bodyClass,
  h2Class,
  pageLeadClass,
  pageTitleClass,
  statusClass,
} from '@/lib/styles'
import { aibLocaleHref, type AibLocale } from '@/lib/locale'
import { pageMetadata } from '@/lib/metadata'

export function sitacGuideMetadata(locale: AibLocale): Metadata {
  const copy = aibSitacCopy(locale)
  return pageMetadata({
    path: '/sitac/guide',
    locale,
    title: copy.guide.title,
    description: copy.guide.description,
    card: 'sitac',
  })
}

export function SitacGuidePage({ locale }: { locale: AibLocale }) {
  const copy = aibSitacCopy(locale)

  return (
    <article className="max-w-3xl space-y-10">
      <header className="space-y-4">
        <h1 className={pageTitleClass}>{copy.guide.heading}</h1>
        <p className={pageLeadClass}>{copy.guide.lead}</p>
        <p className={statusClass}>{copy.guide.status}</p>
        <div className="flex pt-1 [&_a]:w-full sm:[&_a]:w-auto">
          <ButtonLink href={SITAC_APP_URL} variant="secondary" size="sm">
            {copy.guide.openApp}
          </ButtonLink>
        </div>
      </header>

      {copy.guide.sections.map(section => (
        <section key={section.title} className="space-y-3">
          <h2 className={h2Class}>{section.title}</h2>
          <div className={`space-y-3 ${bodyClass}`}>
            {section.paragraphs.map((p, i) => (
              <p
                key={i}
                dangerouslySetInnerHTML={{ __html: inlineMarkdown(p) }}
              />
            ))}
          </div>
        </section>
      ))}

      <p className={bodyClass}>
        {copy.guide.seeAlsoBefore}{' '}
        <Link
          href={aibLocaleHref('/sitac/privacy', locale)}
          className="aib-link"
        >
          {copy.nav.privacy}
        </Link>{' '}
        {copy.guide.seeAlsoAnd}{' '}
        <Link href={aibLocaleHref('/sitac/terms', locale)} className="aib-link">
          {copy.nav.terms}
        </Link>
        .
      </p>
    </article>
  )
}
