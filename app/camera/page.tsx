import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PhotoCredit } from '@/components/brand/photo-credit'
import { StampedPhoto } from '@/components/camera/stamped-photo'
import { Viewfinder } from '@/components/camera/viewfinder'
import { FeatureList } from '@/components/layout/feature-list'
import { ButtonLink } from '@/components/ui/button-link'
import { aibCopy } from '@/lib/camera/copy'
import { demoStamp } from '@/lib/camera/demo-stamp'
import { aibHtml } from '@/lib/camera/html'
import {
  aibLocaleHref,
  localeFromSearchParams,
  type AibLocale,
} from '@/lib/camera/locale'
import { absoluteUrl } from '@/lib/site'
import {
  bodyClass,
  h2Class,
  pageLeadClass,
  pageTitleClass,
  richBodyClass,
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
  const copy = aibCopy(locale)
  const canonical = absoluteUrl('/camera')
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

async function CameraHomePageContent({ searchParams }: Props) {
  const locale: AibLocale = localeFromSearchParams(await searchParams)
  const copy = aibCopy(locale)
  const { demo } = uiCopy(locale)
  const privacyBody = aibHtml(copy.home.privacyBodyHtml, { locale })
  const contactsBody = aibHtml(copy.home.contactsBodyHtml, { locale })

  const testerHref = `mailto:stefano@smnl.dev?subject=${encodeURIComponent(copy.home.testerSubject)}&body=${encodeURIComponent(copy.home.testerBody.replaceAll('\n', '\r\n'))}`

  const stampRows = [
    { value: demoStamp.dateTime, note: copy.home.stampNotes.dateTime },
    { value: demoStamp.coordinates, note: copy.home.stampNotes.coordinates },
    { value: demoStamp.readings, note: copy.home.stampNotes.readings },
    { value: demo.place, note: copy.home.stampNotes.place },
  ]

  return (
    <article className="-mb-20 sm:-mb-32">
      <header className="grid grid-cols-1 items-center gap-12 pb-18 sm:pb-28 md:grid-cols-[1fr_auto] md:gap-14 lg:pr-12">
        <div>
          <h1 className={pageTitleClass}>{copy.home.title}</h1>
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
        <figure className="max-w-full justify-self-center">
          <Viewfinder locale={locale} />
          <figcaption className="mx-auto mt-4 max-w-[17.5rem] text-center text-[0.8125rem] text-aib-muted dark:text-aib-muted-dark">
            {demo.note} <PhotoCredit photo="smokeColumn" locale={locale} />
          </figcaption>
        </figure>
      </header>

      <section
        className={raisedSectionClass}
        aria-labelledby="camera-stamp-heading"
      >
        <h2 id="camera-stamp-heading" className={sectionTitleClass}>
          {copy.home.stampTitle}
        </h2>
        <p className={`mt-4 max-w-2xl ${pageLeadClass}`}>
          {copy.home.stampLead}
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-14">
          <figure className="flex flex-col">
            <StampedPhoto
              photo="lasConchas"
              locale={locale}
              sizes="(min-width: 768px) 800px, 130vw"
              className="aspect-4/3 rounded-aib md:aspect-auto md:flex-1"
              stampClassName="text-[3.4cqw]"
            />
            <figcaption className="mt-3 text-[0.8125rem] text-aib-muted dark:text-aib-muted-dark">
              <PhotoCredit photo="lasConchas" locale={locale} />
            </figcaption>
          </figure>
          <dl>
            {stampRows.map(row => (
              <div
                key={row.value}
                className="space-y-1 border-t border-aib-border-strong py-4 dark:border-aib-border-dark"
              >
                <dt className="font-mono text-[0.875rem] font-medium text-aib-fg sm:text-[1rem] dark:text-aib-fg-inverse">
                  {row.value}
                </dt>
                <dd className={bodyClass}>{row.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        className={sectionClass}
        aria-labelledby="camera-features-heading"
      >
        <h2
          id="camera-features-heading"
          className={`mb-8 sm:mb-10 ${sectionTitleClass}`}
        >
          {copy.home.featuresLabel}
        </h2>
        <FeatureList items={copy.home.features} dense />
      </section>

      <div className={`grid gap-10 md:grid-cols-3 ${raisedSectionClass}`}>
        <section className="space-y-2">
          <h2 className={h2Class}>{copy.home.guideTitle}</h2>
          <p
            className={bodyClass}
            dangerouslySetInnerHTML={{ __html: copy.home.guideBodyHtml }}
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

export default function CameraHomePage(props: Props) {
  return (
    <Suspense fallback={null}>
      <CameraHomePageContent {...props} />
    </Suspense>
  )
}
