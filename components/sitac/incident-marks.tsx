import { ArrowHead, linePath, MapMark } from '@/components/sitac/map-mark'
import { TacticalBadge } from '@/components/sitac/tactical-badge'
import { DEMO_ROAD } from '@/components/sitac/terrain-map'
import {
  DEMO_MAP,
  demoArrows,
  demoBurnedArea,
  demoEvents,
} from '@/lib/sitac/demo-incident'
import { tacticalSymbols, type TacticalSymbolId } from '@/lib/sitac/symbols'
import { cn } from '@/lib/utils'

const lineClass = 'stroke-8 @lg:stroke-5 @3xl:stroke-4'
const fadeClass =
  'transition-opacity duration-300 motion-reduce:transition-none'

const windClass = (symbol: TacticalSymbolId) =>
  symbol === 'wind' && 'dark:brightness-175'

export function IncidentMarks({
  visible,
  current,
  dimOthers = false,
  badgeClassName,
  onSelect,
}: {
  visible: ReadonlySet<TacticalSymbolId>
  current: TacticalSymbolId
  dimOthers?: boolean
  badgeClassName: string
  onSelect?: (symbol: TacticalSymbolId) => void
}) {
  const color = (symbol: TacticalSymbolId) => tacticalSymbols[symbol].color
  const shown = (symbol: TacticalSymbolId) =>
    cn(
      fadeClass,
      !visible.has(symbol)
        ? 'pointer-events-none opacity-0'
        : dimOthers && symbol !== current
          ? 'opacity-35'
          : 'opacity-100'
    )
  const drawn = (symbol: TacticalSymbolId) => ({
    pathLength: 1,
    strokeDasharray: '1 1',
    strokeDashoffset: visible.has(symbol) ? 0 : 1,
    className: cn(
      lineClass,
      'transition-[stroke-dashoffset] duration-700 motion-reduce:transition-none'
    ),
  })

  return (
    <div className="@container absolute inset-0">
      <svg
        viewBox={`0 0 ${DEMO_MAP.width} ${DEMO_MAP.height}`}
        className="absolute inset-0 size-full"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className={cn(lineClass, shown('burned_area'))}
          d={`${linePath(demoBurnedArea)}Z`}
          fill={color('burned_area')}
          fillOpacity={0.45}
          stroke={color('burned_area')}
        />
        {demoArrows.map(({ symbol, points }) => (
          <g
            key={symbol}
            className={cn(shown(symbol), windClass(symbol))}
            stroke={color(symbol)}
          >
            <path d={linePath(points)} {...drawn(symbol)} />
          </g>
        ))}
        <path
          className={shown('road_closed')}
          d={DEMO_ROAD}
          pathLength={100}
          strokeDasharray="17 100"
          strokeDashoffset={-55}
          stroke={color('road_closed')}
          strokeWidth={11}
        />
      </svg>
      {demoArrows.map(({ symbol, points }) => (
        <ArrowHead
          key={symbol}
          points={points}
          color={color(symbol)}
          className={cn(
            'size-3.5 @3xl:size-5',
            shown(symbol),
            windClass(symbol)
          )}
        />
      ))}
      {demoEvents.map(({ symbol, x, y }) => (
        <MapMark
          key={symbol}
          at={[x, y]}
          onClick={onSelect ? () => onSelect(symbol) : undefined}
          className={cn(
            'rounded-[19%]',
            shown(symbol),
            onSelect && 'cursor-pointer',
            symbol === current && 'ring-3 ring-white'
          )}
        >
          <TacticalBadge symbol={symbol} className={badgeClassName} />
        </MapMark>
      ))}
    </div>
  )
}
