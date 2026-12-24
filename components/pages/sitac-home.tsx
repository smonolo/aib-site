import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { PhotoCredit } from '@/components/brand/photo-credit'
import { SheetFrame } from '@/components/brand/sheet-frame'
import { FeatureList } from '@/components/layout/feature-list'
import { JsonLd } from '@/components/layout/json-ld'
import { IncidentMap } from '@/components/sitac/incident-map'
import { SymbolGrid } from '@/components/sitac/symbol-grid'
import { ButtonLink } from '@/components/ui/button-link'
import { aibSitacCopy } from '@/lib/sitac/copy'
import { SITAC_APP_URL } from '@/lib/site'
import {
  bodyClass,
  closingSectionClass,
  h2Class,
  pageLeadClass,
  pageTitleClass,
  raisedSectionClass,
  sectionClass,
  sectionTitleClass,
  statusClass,
  wideMediaClass,
} from '@/lib/styles'
import type { DrawingId } from '@/lib/brand/drawings'
import { photos } from '@/lib/photos'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'
import { aibLocaleHref, type AibLocale } from '@/lib/locale'
import { pageMetadata } from '@/lib/metadata'
import { sitacStructuredData } from '@/lib/structured-data'

const FEATURE_PLATES: readonly DrawingId[] = [
  'triangulation',
  'callouts',
  'perimeters',
  'mapSheet',
]

export function sitacHomeMetadata(locale: AibLocale): Metadata {
  const copy = aibSitacCopy(locale)
  return pageMetadata({
    path: '/sitac',
    locale,
    title: copy.home.metaTitle,
    description: copy.home.description,
    card: 'sitac',
  })
}

export function SitacHomePage({ locale }: { locale: AibLocale }) {
  const copy = aibSitacCopy(locale)

  return (
    <article className="-mb-32 sm:-mb-52">
      <JsonLd data={sitacStructuredData(locale)} />
      <div className="relative isolate space-y-10 pb-18 sm:space-y-12 sm:pb-28">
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
        <div className={wideMediaClass}>
          <IncidentMap locale={locale} />
        </div>
      </div>

      <section
        className={raisedSectionClass}
        aria-labelledby="sitac-symbols-heading"
      >
        <SheetFrame />
        <h2 id="sitac-symbols-heading" className={sectionTitleClass}>
          {copy.home.symbolsTitle}
        </h2>
        <p className={`mt-4 max-w-2xl ${pageLeadClass}`}>
          {copy.home.symbolsLead}
        </p>
        <SymbolGrid locale={locale} />
      </section>

      <section
        className={sectionClass}
        aria-labelledby="sitac-features-heading"
      >
        <SheetFrame />
        <h2
          id="sitac-features-heading"
          className={`mb-8 sm:mb-10 ${sectionTitleClass}`}
        >
          {copy.home.featuresLabel}
        </h2>
        <figure className="mb-10 sm:mb-14">
          <div className="relative left-1/2 aspect-4/3 max-h-[40rem] w-screen -translate-x-1/2 overflow-hidden sm:aspect-21/9">
            <Image
              src={photos.smokeCloud.src}
              alt={uiCopy(locale).photos.alt.smokeCloud}
              fill
              sizes="100vw"
              className="object-cover object-[center_10%]"
            />
          </div>
          <figcaption className="mt-3 text-[0.8125rem] text-aib-muted dark:text-aib-muted-dark">
            <PhotoCredit photo="smokeCloud" locale={locale} />
          </figcaption>
        </figure>
        <FeatureList items={copy.home.features} plates={FEATURE_PLATES} />
      </section>

      <div
        className={cn(
          'grid gap-10 sm:grid-cols-2',
          raisedSectionClass,
          closingSectionClass
        )}
      >
        <SheetFrame />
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
