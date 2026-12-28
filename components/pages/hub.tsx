import type { Metadata } from 'next'
import { CompassTape } from '@/components/brand/compass'
import { Contours } from '@/components/brand/contours'
import { PhotoCredit } from '@/components/brand/photo-credit'
import { SurveyPlate } from '@/components/brand/drawing'
import { Relief } from '@/components/brand/relief'
import { SheetFrame } from '@/components/brand/sheet-frame'
import { StampedPhoto } from '@/components/camera/stamped-photo'
import { Viewfinder } from '@/components/camera/viewfinder'
import { AppIcon, type AppIconName } from '@/components/icons/app-icon'
import { JsonLd } from '@/components/layout/json-ld'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { SkipLink } from '@/components/layout/skip-link'
import { IncidentMap } from '@/components/sitac/incident-map'
import { ButtonLink } from '@/components/ui/button-link'
import { products, SITAC_APP_URL } from '@/lib/site'
import {
  bodyClass,
  closingSectionClass,
  h2Class,
  pageLeadClass,
  plateCellClass,
  plateGridClass,
  sectionClass,
  sectionTitleClass,
  shellClass,
  wideMediaClass,
} from '@/lib/styles'
import type { DrawingId } from '@/lib/brand/drawings'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'
import { aibLocaleHref, type AibLocale } from '@/lib/locale'
import { pageMetadata } from '@/lib/metadata'
import { websiteStructuredData } from '@/lib/structured-data'

const CAMERA_ICONS: readonly AppIconName[] = [
  'clock',
  'target',
  'gallery',
  'offline',
]
const SITAC_ICONS: readonly AppIconName[] = [
  'link',
  'history',
  'lock',
  'export',
]
const PRINCIPLE_PLATES: readonly DrawingId[] = [
  'clinometer',
  'benchmark',
  'scaleBar',
]

export function hubMetadata(locale: AibLocale): Metadata {
  const copy = uiCopy(locale).hub
  return pageMetadata({
    path: '/',
    locale,
    title: copy.metaTitle,
    description: copy.metaDescription,
    card: 'hub',
  })
}

function Highlights({
  items,
  icons,
}: {
  items: string[]
  icons: readonly AppIconName[]
}) {
  return (
    <ul className="border-b border-aib-border-strong dark:border-aib-border-dark">
      {items.map((item, index) => (
        <li
          key={item}
          className="flex items-center gap-3 border-t border-aib-border-strong py-3 text-[0.9375rem] font-medium dark:border-aib-border-dark"
        >
          <AppIcon
            name={icons[index]}
            size={20}
            className="text-aib-muted dark:text-aib-muted-dark"
          />
          {item}
        </li>
      ))}
    </ul>
  )
}

function HubContent({ locale }: { locale: AibLocale }) {
  const { hub: copy, demo } = uiCopy(locale)
  const heroButtonClass =
    'bg-white text-aib-fg hover:bg-aib-border-strong focus-visible:ring-white focus-visible:ring-offset-black'
  const actionsClass = 'mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap'

  return (
    <main
      id="contenuto-principale"
      className="flex-1 outline-none"
      tabIndex={-1}
    >
      <JsonLd data={websiteStructuredData()} />
      <section
        className="relative isolate overflow-clip bg-aib-canvas-inverse text-white"
        aria-labelledby="hub-hero-heading"
      >
        <Contours className="bottom-auto -z-1 hidden h-[36rem] mask-[radial-gradient(ellipse_60%_55%_at_12%_0%,black_35%,transparent),url(/brand/contours.svg)] mask-intersect text-aib-track-active/35 lg:block" />
        <div
          className={cn(
            shellClass,
            'relative grid grid-cols-1 items-center gap-24 pt-[calc(env(safe-area-inset-top)+7rem)] pb-12 md:min-h-[min(100svh,60rem)] md:grid-cols-[1fr_auto] md:gap-10 md:pt-[calc(env(safe-area-inset-top)+5.5rem)] lg:pr-20'
          )}
        >
          <div>
            <h1
              id="hub-hero-heading"
              className="text-[min(9.4vw,3.5rem)] leading-[1.02] font-bold tracking-[-0.045em] whitespace-pre-line md:text-[min(5.2vw,3.75rem)]"
            >
              {copy.title}
            </h1>
            <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-white/90 sm:text-[1.1875rem]">
              {copy.description}
            </p>
            <div className={actionsClass}>
              <ButtonLink
                href={aibLocaleHref(products.camera.path, locale)}
                className={heroButtonClass}
              >
                {products.camera.name}
              </ButtonLink>
              <ButtonLink
                href={aibLocaleHref(products.sitac.path, locale)}
                className={heroButtonClass}
              >
                {products.sitac.name}
              </ButtonLink>
            </div>
          </div>
          <div className="relative max-w-full justify-self-center">
            <Relief />
            <Viewfinder locale={locale} />
            <p className="mt-5 w-0 min-w-full text-center text-[0.8125rem] text-balance text-white/85 [&_a]:focus-visible:ring-white [&_a]:focus-visible:ring-offset-black">
              {demo.note} <PhotoCredit photo="smokeColumn" locale={locale} />
            </p>
          </div>
        </div>
        <CompassTape className="h-14 bg-aib-canvas-inverse text-white" />
      </section>

      <section
        className="relative isolate bg-aib-surface dark:bg-aib-surface-dark"
        aria-labelledby="hub-camera-heading"
      >
        <SheetFrame />
        <div
          className={cn(
            shellClass,
            'grid gap-10 py-18 sm:py-28 md:grid-cols-[5fr_6fr] md:gap-14'
          )}
        >
          <div>
            <h2 id="hub-camera-heading" className={sectionTitleClass}>
              {copy.cameraTitle}
            </h2>
            <p className={cn('mt-5 mb-8', pageLeadClass)}>{copy.cameraBody}</p>
            <Highlights items={copy.cameraHighlights} icons={CAMERA_ICONS} />
            <div className={actionsClass}>
              <ButtonLink href={aibLocaleHref(products.camera.path, locale)}>
                {copy.discoverCamera}
              </ButtonLink>
              <ButtonLink
                href={aibLocaleHref('/camera/guide', locale)}
                variant="secondary"
              >
                {copy.guide}
              </ButtonLink>
            </div>
          </div>
          <figure className="flex flex-col xl:-mr-22">
            <StampedPhoto
              photo="lasConchas"
              locale={locale}
              sizes="(min-width: 768px) 900px, 130vw"
              className="aspect-4/3 rounded-aib md:aspect-auto md:flex-1"
              stampClassName="text-[3.1cqw]"
            />
            <figcaption className="mt-3 text-[0.8125rem] text-aib-muted xl:pr-22 dark:text-aib-muted-dark">
              {demo.note} <PhotoCredit photo="lasConchas" locale={locale} />
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="relative isolate" aria-labelledby="hub-sitac-heading">
        <SheetFrame />
        <div className={cn(shellClass, sectionClass)}>
          <div className="mb-8 grid gap-8 sm:mb-10 md:grid-cols-2 md:gap-14">
            <div>
              <h2 id="hub-sitac-heading" className={sectionTitleClass}>
                {copy.sitacTitle}
              </h2>
              <p className={cn('mt-5', pageLeadClass)}>{copy.sitacBody}</p>
              <div className={actionsClass}>
                <ButtonLink href={aibLocaleHref(products.sitac.path, locale)}>
                  {copy.discoverSitac}
                </ButtonLink>
                <ButtonLink href={SITAC_APP_URL} variant="secondary">
                  {copy.openApp}
                </ButtonLink>
              </div>
            </div>
            <div className="self-end">
              <Highlights items={copy.sitacHighlights} icons={SITAC_ICONS} />
            </div>
          </div>
          <div className={wideMediaClass}>
            <IncidentMap locale={locale} />
          </div>
        </div>
      </section>

      <section
        className="relative isolate bg-aib-surface dark:bg-aib-surface-dark"
        aria-labelledby="hub-principles-heading"
      >
        <SheetFrame />
        <div className={cn(shellClass, sectionClass, closingSectionClass)}>
          <h2 id="hub-principles-heading" className={sectionTitleClass}>
            {copy.principlesTitle}
          </h2>
          <p className={cn('mt-4', pageLeadClass)}>{copy.principlesLead}</p>
          <ul className={cn(plateGridClass, 'mt-8 sm:mt-10 md:grid-cols-3')}>
            {copy.principles.map((item, index) => (
              <li key={item.title} className={plateCellClass}>
                <SurveyPlate drawing={PRINCIPLE_PLATES[index]} />
                <div className="space-y-2 px-5 pb-6 sm:px-6">
                  <h3 className={h2Class}>{item.title}</h3>
                  <p className={bodyClass}>{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export function HubPage({ locale }: { locale: AibLocale }) {
  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-aib-canvas dark:bg-aib-canvas-inverse">
      <SkipLink />
      <SiteHeader overlay />
      <HubContent locale={locale} />
      <SiteFooter />
    </div>
  )
}
