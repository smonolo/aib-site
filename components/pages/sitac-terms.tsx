import type { Metadata } from 'next'
import Link from 'next/link'
import { aibSitacCopy } from '@/lib/sitac/copy'
import {
  bodyClass,
  h2Class,
  listClass,
  metaClass,
  pageTitleClass,
} from '@/lib/styles'
import { aibLocaleHref, type AibLocale } from '@/lib/locale'
import { pageMetadata } from '@/lib/metadata'

export function sitacTermsMetadata(locale: AibLocale): Metadata {
  const copy = aibSitacCopy(locale)
  return pageMetadata({
    path: '/sitac/terms',
    locale,
    title: copy.terms.title,
    description: copy.terms.description,
    card: 'sitac',
  })
}

export function SitacTermsPage({ locale }: { locale: AibLocale }) {
  const copy = aibSitacCopy(locale)

  return (
    <article className="max-w-3xl space-y-10">
      <header className="space-y-3">
        <h1 className={pageTitleClass}>{copy.terms.heading}</h1>
        <p className={metaClass}>{copy.terms.updated}</p>
      </header>

      <p className={bodyClass}>{copy.terms.intro}</p>

      <ul className={listClass}>
        {copy.terms.items.map((item, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
        ))}
      </ul>

      <section className="space-y-2">
        <h2 className={h2Class}>{copy.terms.contactTitle}</h2>
        <p className={bodyClass}>
          <a href="mailto:stefano@smnl.dev" className="aib-link">
            stefano@smnl.dev
          </a>
          {' · '}
          <a
            href="https://smnl.dev"
            className="aib-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            smnl.dev
          </a>
          {' · '}
          <Link
            href={aibLocaleHref('/sitac/privacy', locale)}
            className="aib-link"
          >
            {copy.nav.privacy}
          </Link>
        </p>
      </section>
    </article>
  )
}
