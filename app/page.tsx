import type { Metadata } from 'next'
import { Suspense } from 'react'
import Image from 'next/image'
import { PhotoCredit } from '@/components/brand/photo-credit'
import { StampedPhoto } from '@/components/camera/stamped-photo'
import { Viewfinder } from '@/components/camera/viewfinder'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { SkipLink } from '@/components/layout/skip-link'
import { IncidentMap } from '@/components/sitac/incident-map'
import { ButtonLink } from '@/components/ui/button-link'
import { aibLocaleHref, localeFromSearchParams } from '@/lib/locale'
import { photos } from '@/lib/photos'
import { absoluteUrl, products, SITAC_APP_URL } from '@/lib/site'
import {
  bodyClass,
  h2Class,
  pageLeadClass,
  sectionClass,
  sectionTitleClass,
  shellClass,
} from '@/lib/styles'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const locale = localeFromSearchParams(await searchParams)
  const copy = uiCopy(locale).hub
  const canonical = absoluteUrl('/')
  return {
    title: {
      absolute: copy.metaTitle,
    },
    description: copy.metaDescription,
    alternates: {
      canonical,
      languages: {
        it: canonical,
        en: `${canonical}?lang=en`,
      },
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: canonical,
    },
  }
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="border-b border-aib-border-strong dark:border-aib-border-dark">
      {items.map(item => (
        <li
          key={item}
          className="border-t border-aib-border-strong py-3 text-[0.9375rem] font-medium dark:border-aib-border-dark"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

async function HubPageContent({ searchParams }: Props) {
  const locale = localeFromSearchParams(await searchParams)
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
      <section
        className="relative isolate overflow-clip bg-black text-white"
        aria-labelledby="hub-hero-heading"
      >
        <div className="absolute inset-0 overflow-hidden" aria-hidden>
          <Image
            src={photos.genoa.src}
            alt=""
            fill
            preload
            sizes="(min-width: 768px) 125vw, 150vh"
            className="object-cover object-[60%_35%] md:origin-left md:scale-125"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/65 via-black/60 via-45% to-black/10 md:bg-linear-to-r md:from-black/75 md:via-black/65 md:via-50% md:to-black/10" />
          <div className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-black/30" />
        </div>
        <div
          className={cn(
            shellClass,
            'relative grid grid-cols-1 items-center gap-12 pt-[calc(env(safe-area-inset-top)+7rem)] md:min-h-[min(100svh,60rem)] md:grid-cols-[1fr_auto] md:gap-10 md:pt-[calc(env(safe-area-inset-top)+5.5rem)] md:pb-12 lg:pr-20'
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
          <div className="max-w-full justify-self-center">
            <Viewfinder locale={locale} />
          </div>
        </div>
        <div
          className={cn(
            shellClass,
            'relative py-4 text-[0.8125rem] text-white/85 [&_a]:focus-visible:ring-white [&_a]:focus-visible:ring-offset-black'
          )}
        >
          <p>
            <PhotoCredit photo="genoa" locale={locale} />
          </p>
        </div>
      </section>

      <section
        className="bg-aib-surface dark:bg-aib-surface-dark"
        aria-labelledby="hub-camera-heading"
      >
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
            <Highlights items={copy.cameraHighlights} />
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
          <figure className="flex flex-col">
            <StampedPhoto
              photo="lasConchas"
              locale={locale}
              sizes="(min-width: 768px) 900px, 130vw"
              className="aspect-4/3 rounded-aib md:aspect-auto md:flex-1"
              stampClassName="text-[3.1cqw]"
            />
            <figcaption className="mt-3 text-[0.8125rem] text-aib-muted dark:text-aib-muted-dark">
              {demo.note} <PhotoCredit photo="lasConchas" locale={locale} />
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="hub-sitac-heading">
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
              <Highlights items={copy.sitacHighlights} />
            </div>
          </div>
          <IncidentMap locale={locale} />
        </div>
      </section>

      <section
        className="bg-aib-surface dark:bg-aib-surface-dark"
        aria-labelledby="hub-principles-heading"
      >
        <div className={cn(shellClass, sectionClass)}>
          <h2 id="hub-principles-heading" className={sectionTitleClass}>
            {copy.principlesTitle}
          </h2>
          <p className={cn('mt-4', pageLeadClass)}>{copy.principlesLead}</p>
          <ul className="mt-8 grid gap-x-10 sm:mt-10 md:grid-cols-3">
            {copy.principles.map(item => (
              <li
                key={item.title}
                className="space-y-2 border-t border-aib-border-strong py-5 dark:border-aib-border-dark"
              >
                <h3 className={h2Class}>{item.title}</h3>
                <p className={bodyClass}>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export default function HubPage(props: Props) {
  return (
    <div className="flex min-h-dvh flex-col bg-aib-canvas dark:bg-aib-canvas-inverse">
      <SkipLink />
      <SiteHeader overlay />
      <Suspense fallback={null}>
        <HubPageContent {...props} />
      </Suspense>
      <SiteFooter />
    </div>
  )
}
