import { TacticalBadge } from '@/components/sitac/tactical-badge'
import { DEMO_ROAD } from '@/components/sitac/terrain-map'
import { DEMO_MAP, demoEvents } from '@/lib/sitac/demo-incident'
import { tacticalSymbols, type TacticalSymbolId } from '@/lib/sitac/symbols'
import { cn } from '@/lib/utils'

const fadeClass =
  'transition-opacity duration-300 motion-reduce:transition-none'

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
    className:
      'transition-[stroke-dashoffset] duration-700 motion-reduce:transition-none',
  })

  return (
    <>
      <svg
        viewBox={`0 0 ${DEMO_MAP.width} ${DEMO_MAP.height}`}
        className="absolute inset-0 size-full"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className={shown('burned_area')}
          d="M700 350C690 270 770 210 850 225S1010 250 1015 330S950 450 860 455S715 430 700 350Z"
          fill={color('burned_area')}
          fillOpacity={0.45}
          stroke={color('burned_area')}
          strokeWidth={5}
        />
        <g
          className={shown('active_front')}
          stroke={color('active_front')}
          strokeWidth={11}
        >
          <path
            d="M735 330C715 385 660 430 592 462"
            {...drawn('active_front')}
          />
          <path d="M622 420L588 464L644 468" />
        </g>
        <g
          className={cn(shown('wind'), 'dark:brightness-175')}
          stroke={color('wind')}
          strokeWidth={8}
        >
          <path d="M1080 85L935 180" {...drawn('wind')} />
          <path d="M950 140L932 182L978 180" />
        </g>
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
      {demoEvents.map(({ symbol, x, y }) => (
        <span
          key={symbol}
          onClick={onSelect ? () => onSelect(symbol) : undefined}
          className={cn(
            'absolute flex -translate-1/2 rounded-[19%]',
            shown(symbol),
            onSelect && 'cursor-pointer',
            symbol === current && 'ring-3 ring-white'
          )}
          style={{
            left: `${(x / DEMO_MAP.width) * 100}%`,
            top: `${(y / DEMO_MAP.height) * 100}%`,
          }}
        >
          <TacticalBadge symbol={symbol} className={badgeClassName} />
        </span>
      ))}
    </>
  )
}
