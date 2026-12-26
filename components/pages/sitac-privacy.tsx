import type { Metadata } from 'next'
import { SitePrivacyNote } from '@/components/layout/site-privacy-note'
import { TableRegion } from '@/components/layout/table-region'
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

export function sitacPrivacyMetadata(locale: AibLocale): Metadata {
  const copy = aibSitacCopy(locale)
  return pageMetadata({
    path: '/sitac/privacy',
    locale,
    title: copy.privacy.title,
    description: copy.privacy.description,
    card: 'sitac',
  })
}

export function SitacPrivacyPage({ locale }: { locale: AibLocale }) {
  const copy = aibSitacCopy(locale)

  return (
    <article className="max-w-3xl space-y-10">
      <header className="space-y-3">
        <h1 className={pageTitleClass}>{copy.privacy.heading}</h1>
        <p className={metaClass}>{copy.privacy.updated}</p>
      </header>

      <div className="space-y-4">
        <p className={bodyClass}>{copy.privacy.intro}</p>
        <p
          className={bodyClass}
          dangerouslySetInnerHTML={{ __html: copy.privacy.sourceBodyHtml }}
        />
        <SitePrivacyNote locale={locale} />
      </div>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.privacy.summaryTitle}</h2>
        <ul className={listClass}>
          {copy.privacy.summary.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 id="privacy-data-heading" className={h2Class}>
          {copy.privacy.dataTitle}
        </h2>
        <TableRegion labelledBy="privacy-data-heading">
          <table className="w-full min-w-[36rem] border-collapse text-left text-[0.8125rem]">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="border-b border-aib-border px-3.5 py-3 font-semibold text-aib-fg dark:border-aib-border-dark dark:text-aib-fg-inverse"
                >
                  {copy.privacy.colData}
                </th>
                <th
                  scope="col"
                  className="border-b border-aib-border px-3.5 py-3 font-semibold text-aib-fg dark:border-aib-border-dark dark:text-aib-fg-inverse"
                >
                  {copy.privacy.colWhere}
                </th>
                <th
                  scope="col"
                  className="border-b border-aib-border px-3.5 py-3 font-semibold text-aib-fg dark:border-aib-border-dark dark:text-aib-fg-inverse"
                >
                  {copy.privacy.colWhy}
                </th>
              </tr>
            </thead>
            <tbody>
              {copy.privacy.dataRows.map(row => (
                <tr
                  key={row.data}
                  className="border-b border-aib-border last:border-b-0 dark:border-aib-border-dark"
                >
                  <td className="px-3.5 py-3 align-top text-aib-muted dark:text-aib-muted-dark">
                    {row.data}
                  </td>
                  <td className="px-3.5 py-3 align-top text-aib-muted dark:text-aib-muted-dark">
                    {row.where}
                  </td>
                  <td className="px-3.5 py-3 align-top text-aib-muted dark:text-aib-muted-dark">
                    {row.why}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableRegion>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.privacy.accessTitle}</h2>
        <ul className={listClass}>
          {copy.privacy.access.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.privacy.shareTitle}</h2>
        <p className={bodyClass}>{copy.privacy.shareBody}</p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.privacy.legalTitle}</h2>
        <ul className={listClass}>
          {copy.privacy.legal.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.privacy.recipientsTitle}</h2>
        <ul className={listClass}>
          {copy.privacy.recipients.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.privacy.retentionTitle}</h2>
        <ul className={listClass}>
          {copy.privacy.retention.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.privacy.rightsTitle}</h2>
        <p className={bodyClass}>{copy.privacy.rights}</p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.privacy.minorsTitle}</h2>
        <p className={bodyClass}>{copy.privacy.minors}</p>
      </section>

      <section className="space-y-2">
        <h2 className={h2Class}>{copy.privacy.contactTitle}</h2>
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
            href={aibLocaleHref('/sitac/terms', locale)}
            className="aib-link"
          >
            {copy.nav.terms}
          </Link>
        </p>
      </section>
    </article>
  )
}
