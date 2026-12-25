import type { ComponentProps } from 'react'
import { ArrowRightIcon } from '@solar-icons/react/linear/arrow-right'
import { TextFieldIcon } from '@solar-icons/react/linear/text-field'
import { WidgetIcon } from '@solar-icons/react/linear/widget'
import { TacticalBadge } from '@/components/sitac/tactical-badge'
import { DEMO_ROAD, TerrainMap } from '@/components/sitac/terrain-map'
import type { AibLocale } from '@/lib/locale'
import { aibSitacCopy, type SitacCopy } from '@/lib/sitac/copy'
import { DEMO_MAP } from '@/lib/sitac/demo-incident'
import {
  scenarioAreas,
  scenarioArrows,
  scenarioLabels,
  scenarioSymbols,
  type ScenarioPoint,
} from '@/lib/sitac/demo-scenario'
import { tacticalSymbols, type TacticalSymbolId } from '@/lib/sitac/symbols'
import { cn } from '@/lib/utils'

const ANNOTATION_ICONS = {
  arrow: ArrowRightIcon,
  shape: WidgetIcon,
  text: TextFieldIcon,
}

const ROAD_WIDTH = 5
const pointBadgeClass = 'size-5 sm:size-6 lg:size-9'
const drawingBadgeClass = 'size-4 sm:size-4.5 lg:size-6'
const textBadgeClass = 'size-4 sm:size-5 lg:size-7'
const lineClass = 'stroke-2 lg:stroke-3'

const strokeOf = (symbol?: TacticalSymbolId) =>
  symbol ? tacticalSymbols[symbol].color : 'currentColor'

const windClass = (symbol?: TacticalSymbolId) =>
  symbol === 'wind' ? 'dark:brightness-175' : undefined

function arrowBearing(points: readonly ScenarioPoint[]) {
  const [from, to] = points.slice(-2)
  const degrees =
    (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI + 90
  return `${degrees.toFixed(1)}deg`
}

function Mark({
  at: [x, y],
  className,
  ...props
}: { at: ScenarioPoint } & ComponentProps<'span'>) {
  return (
    <span
      className={cn('absolute flex -translate-1/2', className)}
      style={{
        left: `${(x / DEMO_MAP.width) * 100}%`,
        top: `${(y / DEMO_MAP.height) * 100}%`,
      }}
      {...props}
    />
  )
}

function AnnotationBadge({
  kind,
  className,
}: {
  kind: keyof typeof ANNOTATION_ICONS
  className: string
}) {
  const Icon = ANNOTATION_ICONS[kind]
  return (
    <span
      className={cn(
        'flex items-center justify-center rounded-[19%] bg-aib-fg text-aib-fg-inverse dark:bg-aib-fg-inverse dark:text-aib-fg',
        className
      )}
    >
      <Icon size="56%" color="currentColor" strokeWidth={2.25} />
    </span>
  )
}

function ScenarioMarks({
  labels,
}: {
  labels: SitacCopy['scenario']['labels']
}) {
  return (
    <>
      <svg
        viewBox={`0 0 ${DEMO_MAP.width} ${DEMO_MAP.height}`}
        className="absolute inset-0 size-full text-aib-fg dark:text-aib-fg-inverse"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {scenarioAreas.map(({ symbol, points }) => (
          <path
            key={points.join()}
            d={`M${points.join('L')}Z`}
            fill={strokeOf(symbol)}
            fillOpacity={symbol ? 0.45 : 0.15}
            stroke={strokeOf(symbol)}
            vectorEffect="non-scaling-stroke"
            className={lineClass}
          />
        ))}
        <path
          d={DEMO_ROAD}
          pathLength={100}
          strokeDasharray="12 100"
          strokeDashoffset={-48}
          stroke={tacticalSymbols.road_closed.color}
          strokeWidth={ROAD_WIDTH}
        />
        {scenarioArrows.map(({ symbol, points }) => (
          <path
            key={points.join()}
            d={`M${points.join('L')}`}
            stroke={strokeOf(symbol)}
            vectorEffect="non-scaling-stroke"
            className={cn(lineClass, windClass(symbol))}
          />
        ))}
      </svg>
      {scenarioArrows.map(({ symbol, points }) => (
        <Mark
          key={points.join()}
          at={points[points.length - 1]}
          className="text-aib-fg dark:text-aib-fg-inverse"
        >
          <svg
            viewBox="0 0 64 64"
            className={cn('size-3 sm:size-3.5 lg:size-5', windClass(symbol))}
            style={{ rotate: arrowBearing(points) }}
          >
            <path d="M32 10L54 50L32 42L10 50Z" fill={strokeOf(symbol)} />
          </svg>
        </Mark>
      ))}
      {[...scenarioAreas, ...scenarioArrows].map(({ kind, symbol, badge }) => (
        <Mark key={badge.join()} at={badge}>
          {symbol ? (
            <TacticalBadge symbol={symbol} className={drawingBadgeClass} />
          ) : (
            <AnnotationBadge kind={kind} className={drawingBadgeClass} />
          )}
        </Mark>
      ))}
      {scenarioSymbols.map(({ symbol, at }) => (
        <Mark key={at.join()} at={at}>
          <TacticalBadge symbol={symbol} className={pointBadgeClass} />
        </Mark>
      ))}
      {scenarioLabels.map(({ id, at, onPhones }) => (
        <Mark key={id} at={at} className={cn(!onPhones && 'max-md:hidden')}>
          <AnnotationBadge kind="text" className={textBadgeClass} />
          <span className="absolute top-full left-1/2 mt-0.5 -translate-x-1/2 text-[0.6875rem] font-medium whitespace-nowrap text-aib-fg [-webkit-text-stroke:3px_var(--color-aib-land)] [paint-order:stroke_fill] lg:text-[0.875rem] dark:text-aib-fg-inverse dark:[-webkit-text-stroke-color:var(--color-aib-canvas-inverse)]">
            {labels[id]}
          </span>
        </Mark>
      ))}
    </>
  )
}

export function ScenarioMap({
  locale,
  className,
}: {
  locale: AibLocale
  className?: string
}) {
  const { scenario } = aibSitacCopy(locale)
  return (
    <div
      role="img"
      aria-label={scenario.alt}
      className={cn(
        'overflow-hidden bg-aib-land dark:bg-aib-land-dark',
        className
      )}
    >
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 aspect-8/5 w-[210%] -translate-x-[58.3%] -translate-y-[71.3%] sm:w-[120%]"
      >
        <TerrainMap roadWidth={ROAD_WIDTH} />
        <ScenarioMarks labels={scenario.labels} />
      </div>
    </div>
  )
}
