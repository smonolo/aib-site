import type { Metadata } from 'next'
import { Suspense } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { PhotoCredit } from '@/components/brand/photo-credit'
import { FeatureList } from '@/components/layout/feature-list'
import { IncidentMap } from '@/components/sitac/incident-map'
import { TacticalBadge } from '@/components/sitac/tactical-badge'
import { ButtonLink } from '@/components/ui/button-link'
import { aibLocaleHref, localeFromSearchParams } from '@/lib/locale'
import { aibSitacCopy } from '@/lib/sitac/copy'
import { photos } from '@/lib/photos'
import { tacticalSymbolIds } from '@/lib/sitac/symbols'
import { absoluteUrl, SITAC_APP_URL } from '@/lib/site'
import {
  bodyClass,
  h2Class,
  pageLeadClass,
  pageTitleClass,
  raisedSectionClass,
  sectionClass,
  sectionTitleClass,
  statusClass,
} from '@/lib/styles'
import { uiCopy } from '@/lib/ui-copy'

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const locale = localeFromSearchParams(await searchParams)
  const copy = aibSitacCopy(locale)
  const canonical = absoluteUrl('/sitac')
  return {
    title: copy.home.title,
    description: copy.home.description,
    alternates: {
      canonical,
      languages: {
        it: canonical,
        en: `${canonical}?lang=en`,
      },
    },
    openGraph: {
      title: copy.home.title,
      description: copy.home.description,
      url: canonical,
    },
  }
}

async function SitacHomePageContent({ searchParams }: Props) {
  const locale = localeFromSearchParams(await searchParams)
  const copy = aibSitacCopy(locale)

  return (
    <article className="-mb-20 sm:-mb-32">
      <div className="space-y-10 pb-18 sm:space-y-12 sm:pb-28">
        <header className="grid gap-8 md:grid-cols-2 md:gap-16">
          <div>
            <h1 className={pageTitleClass}>{copy.home.title}</h1>
            <p className={`mt-5 ${pageLeadClass}`}>{copy.home.lead}</p>
            <p className={`mt-4 ${statusClass}`}>{copy.home.status}</p>
            <div className="mt-8 flex flex-col sm:flex-row">
              <ButtonLink href={SITAC_APP_URL}>{copy.home.appCta}</ButtonLink>
            </div>
          </div>
          <div className={`space-y-4 md:pt-3 ${bodyClass}`}>
            <p>{copy.home.intro1}</p>
            <p>{copy.home.intro2}</p>
          </div>
        </header>
        <IncidentMap locale={locale} />
      </div>

      <section
        className={raisedSectionClass}
        aria-labelledby="sitac-symbols-heading"
      >
        <h2 id="sitac-symbols-heading" className={sectionTitleClass}>
          {copy.home.symbolsTitle}
        </h2>
        <p className={`mt-4 max-w-2xl ${pageLeadClass}`}>
          {copy.home.symbolsLead}
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:mt-10 sm:grid-cols-3 md:grid-cols-5">
          {tacticalSymbolIds.map(symbol => (
            <li
              key={symbol}
              className="flex items-center gap-3 text-[0.9375rem] leading-tight font-semibold"
            >
              <TacticalBadge symbol={symbol} className="size-11" />
              {copy.symbols[symbol]}
            </li>
          ))}
        </ul>
      </section>

      <section
        className={sectionClass}
        aria-labelledby="sitac-features-heading"
      >
        <h2
          id="sitac-features-heading"
          className={`mb-8 sm:mb-10 ${sectionTitleClass}`}
        >
          {copy.home.featuresLabel}
        </h2>
        <figure className="mb-10 sm:mb-14">
          <div className="relative aspect-4/3 overflow-hidden rounded-aib sm:aspect-21/9">
            <Image
              src={photos.tuscolo.src}
              alt={uiCopy(locale).photos.alt.tuscolo}
              fill
              sizes="(min-width: 1024px) 976px, 100vw"
              className="object-cover object-[center_60%]"
            />
          </div>
          <figcaption className="mt-3 text-[0.8125rem] text-aib-muted dark:text-aib-muted-dark">
            <PhotoCredit photo="tuscolo" locale={locale} />
          </figcaption>
        </figure>
        <FeatureList items={copy.home.features} />
      </section>

      <div className={`grid gap-10 sm:grid-cols-2 ${raisedSectionClass}`}>
        <section className="space-y-2">
          <h2 className={h2Class}>{copy.home.guideTitle}</h2>
          <p className={bodyClass}>
            {copy.home.guideBody}{' '}
            <Link
              href={aibLocaleHref('/sitac/guide', locale)}
              className="aib-link"
            >
              {copy.home.guideLink}
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className={h2Class}>{copy.home.privacyTitle}</h2>
          <p className={bodyClass}>
            {copy.home.privacyBody}{' '}
            <Link
              href={aibLocaleHref('/sitac/privacy', locale)}
              className="aib-link"
            >
              {copy.home.privacyLink}
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className={h2Class}>{copy.home.termsTitle}</h2>
          <p className={bodyClass}>
            {copy.home.termsBody}{' '}
            <Link
              href={aibLocaleHref('/sitac/terms', locale)}
              className="aib-link"
            >
              {copy.home.termsLink}
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className={h2Class}>{copy.home.contactsTitle}</h2>
          <p className={bodyClass}>
            <a href="mailto:stefano@smnl.dev" className="aib-link">
              stefano@smnl.dev
            </a>
          </p>
        </section>
      </div>
    </article>
  )
}

export default function SitacHomePage(props: Props) {
  return (
    <Suspense fallback={null}>
      <SitacHomePageContent {...props} />
    </Suspense>
  )
}
