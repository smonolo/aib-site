import { ArrowRightIcon } from '@solar-icons/react/linear/arrow-right'
import { TextFieldIcon } from '@solar-icons/react/linear/text-field'
import { WidgetIcon } from '@solar-icons/react/linear/widget'
import { ArrowHead, linePath, MapMark } from '@/components/sitac/map-mark'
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
            d={`${linePath(points)}Z`}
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
            d={linePath(points)}
            stroke={strokeOf(symbol)}
            vectorEffect="non-scaling-stroke"
            className={cn(lineClass, windClass(symbol))}
          />
        ))}
      </svg>
      {scenarioArrows.map(({ symbol, points }) => (
        <ArrowHead
          key={points.join()}
          points={points}
          color={strokeOf(symbol)}
          className={cn(
            'size-3 text-aib-fg sm:size-3.5 lg:size-5 dark:text-aib-fg-inverse',
            windClass(symbol)
          )}
        />
      ))}
      {[...scenarioAreas, ...scenarioArrows].map(({ kind, symbol, badge }) => (
        <MapMark key={badge.join()} at={badge}>
          {symbol ? (
            <TacticalBadge symbol={symbol} className={drawingBadgeClass} />
          ) : (
            <AnnotationBadge kind={kind} className={drawingBadgeClass} />
          )}
        </MapMark>
      ))}
      {scenarioSymbols.map(({ symbol, at }) => (
        <MapMark key={at.join()} at={at}>
          <TacticalBadge symbol={symbol} className={pointBadgeClass} />
        </MapMark>
      ))}
      {scenarioLabels.map(({ id, at, onPhones }) => (
        <MapMark key={id} at={at} className={cn(!onPhones && 'max-md:hidden')}>
          <AnnotationBadge kind="text" className={textBadgeClass} />
          <span className="absolute top-full left-1/2 mt-0.5 -translate-x-1/2 text-[0.6875rem] font-medium whitespace-nowrap text-aib-fg [-webkit-text-stroke:3px_var(--color-aib-land)] [paint-order:stroke_fill] lg:text-[0.875rem] dark:text-aib-fg-inverse dark:[-webkit-text-stroke-color:var(--color-aib-canvas-inverse)]">
            {labels[id]}
          </span>
        </MapMark>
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
