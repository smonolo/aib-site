import type { Metadata } from 'next'
import Link from 'next/link'
import { CookieSettingsButton } from '@/components/layout/cookie-settings-button'
import { ProductShell } from '@/components/layout/product-shell'
import { buttonVariants } from '@/components/ui/button'
import { cookiesCopy } from '@/lib/cookies-copy'
import { aibLocaleHref, type AibLocale } from '@/lib/locale'
import { pageMetadata } from '@/lib/metadata'
import { products, site } from '@/lib/site'
import {
  bodyClass,
  h2Class,
  listClass,
  metaClass,
  pageTitleClass,
} from '@/lib/styles'
import { uiCopy } from '@/lib/ui-copy'

export function cookiesMetadata(locale: AibLocale): Metadata {
  const copy = cookiesCopy(locale)
  return pageMetadata({
    path: '/cookies',
    locale,
    title: `${copy.title} · ${site.name}`,
    description: copy.description,
    card: 'hub',
  })
}

function CookiesContent({ locale }: { locale: AibLocale }) {
  const copy = cookiesCopy(locale)

  return (
    <article className="max-w-3xl space-y-10">
      <header className="space-y-3">
        <h1 className={pageTitleClass}>{copy.title}</h1>
        <p className={metaClass}>{copy.updated}</p>
      </header>

      <p className={bodyClass}>
        {copy.intro}{' '}
        <Link
          href={aibLocaleHref('/camera/privacy', locale)}
          className="aib-link"
        >
          {products.camera.name}
        </Link>{' '}
        {copy.introAnd}{' '}
        <Link
          href={aibLocaleHref('/sitac/privacy', locale)}
          className="aib-link"
        >
          {products.sitac.name}
        </Link>
        .
      </p>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.summaryTitle}</h2>
        <ul className={listClass}>
          {copy.summary.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.choiceTitle}</h2>
        <p className={bodyClass}>{copy.choice}</p>
        <CookieSettingsButton
          className={buttonVariants({ variant: 'secondary', size: 'sm' })}
        >
          {uiCopy(locale).consent.settings}
        </CookieSettingsButton>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.storageTitle}</h2>
        <dl className="border-b border-aib-border-strong dark:border-aib-border-dark">
          {copy.storage.map(item => (
            <div
              key={item.name}
              className="space-y-1 border-t border-aib-border-strong py-4 dark:border-aib-border-dark"
            >
              <dt className="text-[0.9375rem] font-semibold wrap-anywhere">
                {item.name}
              </dt>
              <dd className={bodyClass}>{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.analyticsTitle}</h2>
        {copy.analytics.map(paragraph => (
          <p key={paragraph} className={bodyClass}>
            {paragraph}
          </p>
        ))}
        <p className={bodyClass}>
          <a
            href={`https://policies.google.com/technologies/partner-sites?hl=${locale}`}
            className="aib-link"
          >
            {copy.googleLink}
          </a>
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.hostingTitle}</h2>
        <p className={bodyClass}>{copy.hosting}</p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.rightsTitle}</h2>
        <p className={bodyClass}>{copy.rights}</p>
        <p className={bodyClass}>
          <a href={site.email.href} className="aib-link">
            {site.email.display}
          </a>
        </p>
      </section>
    </article>
  )
}

export function CookiesPage({ locale }: { locale: AibLocale }) {
  return (
    <ProductShell>
      <CookiesContent locale={locale} />
    </ProductShell>
  )
}
