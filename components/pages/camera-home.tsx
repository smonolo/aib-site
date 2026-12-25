import type { Metadata } from 'next'
import { ProductTitle } from '@/components/brand/product-title'
import { CompassRose } from '@/components/brand/compass'
import { PhotoCredit } from '@/components/brand/photo-credit'
import { SheetFrame } from '@/components/brand/sheet-frame'
import { AimDemo } from '@/components/camera/aim-demo'
import { StampReader } from '@/components/camera/stamp-reader'
import { Viewfinder } from '@/components/camera/viewfinder'
import { FeatureList } from '@/components/layout/feature-list'
import { JsonLd } from '@/components/layout/json-ld'
import { ButtonLink } from '@/components/ui/button-link'
import { aibCopy } from '@/lib/camera/copy'
import { demoStamp } from '@/lib/camera/demo-stamp'
import { aibHtml } from '@/lib/camera/html'
import {
  bodyClass,
  closingSectionClass,
  h2Class,
  pageLeadClass,
  richBodyClass,
  raisedSectionClass,
  sectionClass,
  sectionTitleClass,
  statusClass,
} from '@/lib/styles'
import type { DrawingId } from '@/lib/brand/drawings'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'
import { aibLocaleHref, type AibLocale } from '@/lib/locale'
import { pageMetadata } from '@/lib/metadata'
import { cameraStructuredData } from '@/lib/structured-data'

const FEATURE_PLATES: readonly DrawingId[] = [
  'bearing',
  'viewfinder',
  'position',
  'contactSheet',
  'traverse',
  'compass',
]

export function cameraHomeMetadata(locale: AibLocale): Metadata {
  const copy = aibCopy(locale)
  return pageMetadata({
    path: '/camera',
    locale,
    title: copy.home.metaTitle,
    description: copy.home.description,
    card: 'camera',
  })
}

export function CameraHomePage({ locale }: { locale: AibLocale }) {
  const copy = aibCopy(locale)
  const { demo } = uiCopy(locale)
  const privacyBody = aibHtml(copy.home.privacyBodyHtml, { locale })
  const guideBody = aibHtml(copy.home.guideBodyHtml, { locale })
  const contactsBody = aibHtml(copy.home.contactsBodyHtml, { locale })

  const testerHref = `mailto:stefano@smnl.dev?subject=${encodeURIComponent(copy.home.testerSubject)}&body=${encodeURIComponent(copy.home.testerBody.replaceAll('\n', '\r\n'))}`

  const stampRows = [
    { value: demoStamp.dateTime, note: copy.home.stampNotes.dateTime },
    { value: demoStamp.coordinates, note: copy.home.stampNotes.coordinates },
    { value: demoStamp.readings, note: copy.home.stampNotes.readings },
    { value: demo.place, note: copy.home.stampNotes.place },
  ]

  return (
    <article className="-mb-32 sm:-mb-52">
      <JsonLd data={cameraStructuredData(locale)} />
      <header className="relative isolate grid grid-cols-1 items-center gap-12 pb-18 sm:pb-28 md:grid-cols-[1fr_auto] md:gap-14 lg:pr-12">
        <div>
          <ProductTitle product="camera" />
          <p className={`mt-5 max-w-xl ${pageLeadClass}`}>{copy.home.lead}</p>
          <p className={`mt-4 ${statusClass}`}>{copy.home.status}</p>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <ButtonLink href={copy.home.appStoreUrl}>
              {copy.home.appStoreCta}
            </ButtonLink>
            <ButtonLink href={testerHref} variant="secondary">
              {copy.home.testerCta}
            </ButtonLink>
            <ButtonLink
              href={aibLocaleHref('/camera/guide', locale)}
              variant="secondary"
            >
              {copy.home.guideLink}
            </ButtonLink>
          </div>
          <div className={`mt-10 max-w-xl space-y-4 ${bodyClass}`}>
            <p>{copy.home.intro1}</p>
            <p>{copy.home.intro2}</p>
          </div>
        </div>
        <figure className="relative max-w-full justify-self-center">
          <CompassRose className="top-74 left-1/2 -z-1 size-[40rem] -translate-1/2 mask-b-from-70% mask-b-to-88% md:size-[46rem] md:mask-l-from-58% md:mask-l-to-73%" />
          <Viewfinder locale={locale} />
          <figcaption className="mx-auto mt-4 max-w-[19rem] text-center text-[0.8125rem] text-aib-muted dark:text-aib-muted-dark">
            {demo.note} <PhotoCredit photo="smokeColumn" locale={locale} />
          </figcaption>
        </figure>
      </header>

      <section
        className={raisedSectionClass}
        aria-labelledby="camera-stamp-heading"
      >
        <SheetFrame />
        <h2 id="camera-stamp-heading" className={sectionTitleClass}>
          {copy.home.stampTitle}
        </h2>
        <p className={`mt-4 max-w-2xl ${pageLeadClass}`}>
          {copy.home.stampLead}
        </p>
        <StampReader locale={locale} rows={stampRows} />
      </section>

      <section className={sectionClass} aria-labelledby="camera-aim-heading">
        <SheetFrame />
        <h2 id="camera-aim-heading" className={sectionTitleClass}>
          {copy.home.aim.title}
        </h2>
        <p className={`mt-4 mb-8 max-w-2xl sm:mb-10 ${pageLeadClass}`}>
          {copy.home.aim.lead}
        </p>
        <AimDemo locale={locale} />
      </section>

      <section
        className={raisedSectionClass}
        aria-labelledby="camera-features-heading"
      >
        <SheetFrame />
        <h2
          id="camera-features-heading"
          className={`mb-8 sm:mb-10 ${sectionTitleClass}`}
        >
          {copy.home.featuresLabel}
        </h2>
        <FeatureList items={copy.home.features} plates={FEATURE_PLATES} dense />
      </section>

      <div
        className={cn(
          'grid gap-10 md:grid-cols-3',
          sectionClass,
          closingSectionClass
        )}
      >
        <SheetFrame />
        <section className="space-y-2">
          <h2 className={h2Class}>{copy.home.guideTitle}</h2>
          <p
            className={richBodyClass}
            dangerouslySetInnerHTML={{ __html: guideBody }}
          />
        </section>
        <section className="space-y-2">
          <h2 className={h2Class}>{copy.home.privacyTitle}</h2>
          <p
            className={richBodyClass}
            dangerouslySetInnerHTML={{ __html: privacyBody }}
          />
        </section>
        <section className="space-y-2">
          <h2 className={h2Class}>{copy.home.contactsTitle}</h2>
          <p
            className={richBodyClass}
            dangerouslySetInnerHTML={{ __html: contactsBody }}
          />
        </section>
      </div>
    </article>
  )
}
