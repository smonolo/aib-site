import type { Metadata } from 'next'
import Image from 'next/image'
import { AibLogo } from '@/components/brand/aib-logo'
import { AibMark } from '@/components/brand/aib-mark'
import { Contours } from '@/components/brand/contours'
import { SurveyPlate } from '@/components/brand/drawing'
import { SheetFrame } from '@/components/brand/sheet-frame'
import { ProductShell } from '@/components/layout/product-shell'
import { TacticalBadge } from '@/components/sitac/tactical-badge'
import { ButtonLink } from '@/components/ui/button-link'
import { brandCopy } from '@/lib/brand/copy'
import { drawingIds } from '@/lib/brand/drawings'
import { MARK_PEAK, MARK_POINTS, type MarkVariant } from '@/lib/brand/mark'
import { BRAND_RED, neutralPalette, terrainPalette } from '@/lib/brand/palette'
import {
  PROFILE_GROUND,
  PROFILE_RIDGE,
  PROFILE_VIEW_BOX,
} from '@/lib/brand/profile'
import type { AibLocale } from '@/lib/locale'
import { pageMetadata } from '@/lib/metadata'
import { aibSitacCopy } from '@/lib/sitac/copy'
import { tacticalSymbolIds, tacticalSymbols } from '@/lib/sitac/symbols'
import { site } from '@/lib/site'
import {
  bodyClass,
  cellClass,
  cellGridClass,
  closingSectionClass,
  h2Class,
  h3Class,
  listClass,
  pageLeadClass,
  pageTitleClass,
  plateCellClass,
  plateGridClass,
  raisedSectionClass,
  sectionClass,
  sectionTitleClass,
} from '@/lib/styles'
import { cn } from '@/lib/utils'

const LOGO_BACKGROUNDS = [
  {
    id: 'light',
    className: 'bg-aib-canvas text-aib-fg',
  },
  {
    id: 'dark',
    className: 'bg-aib-canvas-inverse text-aib-fg-inverse',
  },
  {
    id: 'red',
    className: 'bg-aib-brand text-white',
  },
] as const

const MARK_VARIANTS: readonly MarkVariant[] = ['brand', 'camera', 'sitac']

const valueClass =
  'font-mono text-[0.8125rem] font-medium text-aib-fg dark:text-aib-fg-inverse'
const rowListClass =
  'border-b border-aib-border-strong dark:border-aib-border-dark'
const rowClass = 'border-t border-aib-border-strong dark:border-aib-border-dark'

export function brandMetadata(locale: AibLocale): Metadata {
  const copy = brandCopy(locale)
  return pageMetadata({
    path: '/brand',
    locale,
    title: `${copy.metaTitle} · ${site.name}`,
    description: copy.description,
    card: 'hub',
  })
}

function SectionHeading({
  id,
  title,
  lead,
}: {
  id: string
  title: string
  lead: string
}) {
  return (
    <div className="mb-8 sm:mb-10">
      <h2 id={id} className={sectionTitleClass}>
        {title}
      </h2>
      <p className={cn('mt-4 max-w-2xl', pageLeadClass)}>{lead}</p>
    </div>
  )
}

function ClearSpace({ label }: { label: string }) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="-17 -15 130 124"
      fill="none"
      strokeWidth={0.6}
      className="mx-auto w-full max-w-88 text-aib-fg dark:text-aib-fg-inverse"
    >
      <path
        d="M-15 -13H111V107H-15Z"
        stroke="currentColor"
        strokeDasharray="2 2.5"
      />
      <path d="M6 8H90V86H6Z" stroke="currentColor" opacity={0.35} />
      {[
        [-4.5, 47],
        [100.5, 47],
        [48, -2.5],
        [48, 96.5],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx} ${cy}`}
          cx={cx}
          cy={cy}
          r={10.5}
          stroke="currentColor"
          opacity={0.35}
        />
      ))}
      <path d={MARK_PEAK} fill="currentColor" />
      <path d={MARK_POINTS.brand} fill="currentColor" />
    </svg>
  )
}

function PaletteList<Id extends string>({
  title,
  note,
  palette,
  labels,
}: {
  title: string
  note: string
  palette: Record<Id, { light: string; dark: string }>
  labels: Record<Id, { title: string; body: string }>
}) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className={h2Class}>{title}</h3>
        <p className={bodyClass}>{note}</p>
      </div>
      <ul className={rowListClass}>
        {(Object.keys(palette) as Id[]).map(id => (
          <li key={id} className={cn(rowClass, 'flex items-center gap-4 py-3')}>
            <span
              aria-hidden
              className="flex h-11 w-20 shrink-0 overflow-hidden rounded-aib-sm border border-aib-border-strong dark:border-aib-border-strong-dark"
            >
              <span
                className="flex-1"
                style={{ backgroundColor: palette[id].light }}
              />
              <span
                className="flex-1"
                style={{ backgroundColor: palette[id].dark }}
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className={cn('block', h3Class)}>{labels[id].title}</span>
              <span className={cn('block', bodyClass)}>{labels[id].body}</span>
            </span>
            <span className={cn('flex flex-col text-right', valueClass)}>
              <span>{palette[id].light}</span>
              <span>{palette[id].dark}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function BrandContent({ locale }: { locale: AibLocale }) {
  const copy = brandCopy(locale)
  const { symbols } = aibSitacCopy(locale)
  const typeSamples = [
    'text-[clamp(2.25rem,8vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.045em]',
    'max-w-xl text-[1.125rem] leading-relaxed sm:text-[1.375rem]',
    'font-mono text-[1.25rem] font-medium sm:text-[2rem]',
  ]

  return (
    <article className="-mb-32 sm:-mb-52">
      <header className="pb-18 sm:pb-28">
        <h1 className={pageTitleClass}>{copy.title}</h1>
        <p className={cn('mt-5 max-w-2xl', pageLeadClass)}>{copy.lead}</p>
      </header>

      <section className={raisedSectionClass} aria-labelledby="brand-logo">
        <SheetFrame />
        <SectionHeading
          id="brand-logo"
          title={copy.logoTitle}
          lead={copy.logoLead}
        />
        <ul className={cn(cellGridClass, 'md:grid-cols-3')}>
          {LOGO_BACKGROUNDS.map(({ id, className }) => (
            <li key={id} className={cn(cellClass, 'flex flex-col')}>
              <div
                className={cn(
                  'flex h-44 items-center justify-center sm:h-56',
                  className
                )}
              >
                {id === 'red' ? (
                  <AibMark className="h-20 w-auto" />
                ) : (
                  <AibLogo className="text-[2.5rem]" />
                )}
              </div>
              <p className={cn('p-5 sm:px-6', bodyClass)}>
                {copy.backgrounds[id]}
              </p>
            </li>
          ))}
          {MARK_VARIANTS.map(variant => (
            <li
              key={variant}
              className={cn(
                cellClass,
                'flex items-center gap-5 p-5 sm:p-6 md:flex-col md:items-start md:gap-8 md:pt-10'
              )}
            >
              <AibMark
                variant={variant}
                className="h-16 w-auto shrink-0 md:h-24"
              />
              <div>
                <h3 className={h2Class}>{copy.marks[variant].title}</h3>
                <p className={cn('mt-1', bodyClass)}>
                  {copy.marks[variant].body}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <ClearSpace label={copy.spaceAlt} />
          <div className="space-y-4">
            <h3 className={h2Class}>{copy.spaceTitle}</h3>
            <ul className={listClass}>
              {copy.logoRules.map(rule => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="brand-color">
        <SheetFrame />
        <SectionHeading
          id="brand-color"
          title={copy.colorTitle}
          lead={copy.colorLead}
        />
        <div className="mb-14 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <span
            aria-hidden
            className="size-28 shrink-0 rounded-aib bg-aib-brand"
          />
          <div className="max-w-xl">
            <h3 className={h2Class}>{copy.red.title}</h3>
            <p className={cn('mt-1', valueClass)}>{BRAND_RED}</p>
            <p className={cn('mt-2', bodyClass)}>{copy.red.body}</p>
          </div>
        </div>
        <div className="grid gap-14 md:grid-cols-2">
          <PaletteList
            title={copy.neutralsTitle}
            note={copy.lightAndDark}
            palette={neutralPalette}
            labels={copy.neutrals}
          />
          <PaletteList
            title={copy.terrainColorsTitle}
            note={copy.lightAndDark}
            palette={terrainPalette}
            labels={copy.terrainColors}
          />
        </div>
        <h3 className={cn('mt-14', h2Class)}>{copy.tacticalTitle}</h3>
        <p className={cn('mt-2', bodyClass)}>{copy.tacticalBody}</p>
        <ul className="mt-6 grid gap-x-6 gap-y-5 min-[26rem]:grid-cols-2 md:grid-cols-5">
          {tacticalSymbolIds.map(symbol => (
            <li key={symbol} className="flex items-center gap-3">
              <TacticalBadge symbol={symbol} className="size-10" />
              <span className="min-w-0">
                <span className={cn('block leading-tight', h3Class)}>
                  {symbols[symbol]}
                </span>
                <span className={valueClass}>
                  {tacticalSymbols[symbol].color}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={raisedSectionClass} aria-labelledby="brand-type">
        <SheetFrame />
        <SectionHeading
          id="brand-type"
          title={copy.typeTitle}
          lead={copy.typeLead}
        />
        <ul className={rowListClass}>
          {copy.typeRoles.map(({ role, sample, spec }, index) => (
            <li
              key={role}
              className={cn(
                rowClass,
                'grid gap-4 py-8 md:grid-cols-[1fr_2fr] md:gap-10'
              )}
            >
              <div>
                <h3 className={h3Class}>{role}</h3>
                <p className={cn('mt-1', bodyClass)}>{spec}</p>
              </div>
              <p className={typeSamples[index]}>{sample}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={sectionClass} aria-labelledby="brand-drawings">
        <SheetFrame />
        <SectionHeading
          id="brand-drawings"
          title={copy.drawingsTitle}
          lead={copy.drawingsLead}
        />
        <ul className={cn(plateGridClass, 'sm:grid-cols-2 md:grid-cols-3')}>
          {drawingIds.map(id => (
            <li key={id} className={plateCellClass}>
              <SurveyPlate drawing={id} />
              <div className="px-5 pb-5">
                <h3 className={h3Class}>{copy.drawings[id].title}</h3>
                <p className={bodyClass}>{copy.drawings[id].body}</p>
              </div>
            </li>
          ))}
          <li
            className={cn(
              plateCellClass,
              'flex flex-col justify-center gap-4 p-5 sm:p-6 md:col-span-2 md:p-10'
            )}
          >
            <h3 className={h2Class}>{copy.drawingRulesTitle}</h3>
            <ul className={listClass}>
              {copy.drawingRules.map(rule => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </li>
        </ul>
      </section>

      <section className={raisedSectionClass} aria-labelledby="brand-ground">
        <SheetFrame />
        <SectionHeading
          id="brand-ground"
          title={copy.groundTitle}
          lead={copy.groundLead}
        />
        <ul className={cn(cellGridClass, 'md:grid-cols-2')}>
          <li className={cellClass}>
            <div className="relative aspect-16/10 overflow-hidden">
              <Contours className="text-aib-placeholder dark:text-aib-track-idle" />
            </div>
            <div className="p-5 sm:p-6">
              <h3 className={h2Class}>{copy.ground.contours.title}</h3>
              <p className={cn('mt-1', bodyClass)}>
                {copy.ground.contours.body}
              </p>
            </div>
          </li>
          <li className={cellClass}>
            <div className="relative aspect-16/10 overflow-hidden bg-aib-canvas-inverse">
              <Image
                src="/brand/relief.svg"
                alt=""
                fill
                className="object-cover object-[78%_50%]"
              />
            </div>
            <div className="p-5 sm:p-6">
              <h3 className={h2Class}>{copy.ground.relief.title}</h3>
              <p className={cn('mt-1', bodyClass)}>{copy.ground.relief.body}</p>
            </div>
          </li>
          <li className={cn(cellClass, 'md:col-span-2')}>
            <svg
              aria-hidden
              viewBox={PROFILE_VIEW_BOX}
              preserveAspectRatio="none"
              className="mt-10 block h-24 w-full sm:h-32"
            >
              <path
                d={PROFILE_GROUND}
                className="fill-aib-surface-muted dark:fill-aib-surface-muted-dark"
              />
              <path
                d={PROFILE_RIDGE}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div className="p-5 sm:p-6">
              <h3 className={h2Class}>{copy.ground.profile.title}</h3>
              <p className={cn('mt-1', bodyClass)}>
                {copy.ground.profile.body}
              </p>
            </div>
          </li>
        </ul>
      </section>

      <section className={sectionClass} aria-labelledby="brand-layout">
        <SheetFrame />
        <SectionHeading
          id="brand-layout"
          title={copy.layoutTitle}
          lead={copy.layoutLead}
        />
        <dl className={rowListClass}>
          {copy.measures.map(({ value, body }) => (
            <div
              key={value}
              className={cn(
                rowClass,
                'grid grid-cols-[6.5rem_1fr] items-baseline gap-4 py-4 sm:grid-cols-[12rem_1fr]'
              )}
            >
              <dt className="font-mono text-[1.125rem] font-medium sm:text-[1.5rem]">
                {value}
              </dt>
              <dd className={bodyClass}>{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className={cn(raisedSectionClass, closingSectionClass)}>
        <SheetFrame />
        <section aria-labelledby="brand-style">
          <h2 id="brand-style" className={sectionTitleClass}>
            {copy.styleTitle}
          </h2>
          <ul className="mt-8 grid gap-8 sm:mt-10 md:grid-cols-3 md:gap-10">
            {copy.style.map(({ title, body }) => (
              <li key={title}>
                <h3 className={h2Class}>{title}</h3>
                <p className={cn('mt-2', bodyClass)}>{body}</p>
              </li>
            ))}
          </ul>
        </section>
        <section
          aria-labelledby="brand-press"
          className={cn(rowClass, 'mt-14 pt-14')}
        >
          <h2 id="brand-press" className={sectionTitleClass}>
            {copy.pressTitle}
          </h2>
          <p className={cn('mt-4 max-w-2xl', pageLeadClass)}>
            {copy.pressBody}
          </p>
          <ul className={cn('mt-5 max-w-2xl', listClass)}>
            {copy.pressContents.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col sm:flex-row">
            <ButtonLink href="/press/openaib-press-kit.zip" download>
              {copy.pressDownload}
            </ButtonLink>
          </div>
        </section>
        <section
          aria-labelledby="brand-usage"
          className={cn(rowClass, 'mt-14 pt-14')}
        >
          <h2 id="brand-usage" className={sectionTitleClass}>
            {copy.usageTitle}
          </h2>
          <div className="mt-5 max-w-2xl space-y-3">
            {copy.usage.map(paragraph => (
              <p key={paragraph} className={bodyClass}>
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row">
            <ButtonLink href={site.email.href} variant="secondary">
              {site.email.display}
            </ButtonLink>
            <ButtonLink
              href={`${site.credits.repository.href}/tree/main/brand`}
              variant="secondary"
            >
              {copy.files}
            </ButtonLink>
          </div>
        </section>
      </div>
    </article>
  )
}

export function BrandPage({ locale }: { locale: AibLocale }) {
  return (
    <ProductShell>
      <BrandContent locale={locale} />
    </ProductShell>
  )
}
