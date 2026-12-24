'use client'

import { useState } from 'react'
import { AppIcon } from '@/components/icons/app-icon'
import { Contours } from '@/components/brand/contours'
import { TacticalBadge } from '@/components/sitac/tactical-badge'
import { focusRingSurfaceClass, touchTargetClass } from '@/lib/focus'
import type { AibLocale } from '@/lib/locale'
import { aibSitacCopy } from '@/lib/sitac/copy'
import { DEMO_MAP, demoEvents } from '@/lib/sitac/demo-incident'
import { tacticalSymbols, type TacticalSymbolId } from '@/lib/sitac/symbols'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

const ROAD = 'M-20 430C180 400 300 430 420 520S700 690 1220 610'
const LAKE =
  'M60 640C70 590 130 610 170 632S260 660 250 700S150 742 100 722S50 690 60 640Z'
const WOODS =
  'M480 -20C450 90 560 150 540 250S420 380 520 440S760 520 900 480S1080 420 1220 450V-20ZM-20 -20H380C400 80 330 200 220 230S60 250 -20 300Z'

const fadeClass =
  'transition-opacity duration-300 motion-reduce:transition-none'

const stepButtonClass = cn(
  touchTargetClass,
  focusRingSurfaceClass,
  'inline-flex items-center justify-center rounded-aib-sm transition-colors hover:bg-aib-surface-muted aria-disabled:opacity-40 aria-disabled:hover:bg-transparent motion-reduce:transition-none dark:hover:bg-aib-surface-muted-dark dark:aria-disabled:hover:bg-transparent'
)

export function IncidentMap({ locale }: { locale: AibLocale }) {
  const [step, setStep] = useState(demoEvents.length)
  const { symbols, demo } = aibSitacCopy(locale)
  const { note } = uiCopy(locale).demo
  const current = demoEvents[step - 1]
  const visible = new Set<TacticalSymbolId>(
    demoEvents.slice(0, step).map(event => event.symbol)
  )
  const goTo = (next: number) =>
    setStep(Math.min(Math.max(next, 1), demoEvents.length))
  const mapDescription = `${demo.mapAlt} ${demo.visibleMarks}: ${[...visible].map(id => symbols[id]).join(', ')}.`
  const shown = (symbol: TacticalSymbolId) =>
    cn(fadeClass, visible.has(symbol) ? 'opacity-100' : 'opacity-0')
  const color = (symbol: TacticalSymbolId) => tacticalSymbols[symbol].color

  return (
    <figure>
      <div className="overflow-hidden rounded-aib bg-aib-surface dark:bg-aib-surface-dark">
        <div
          role="img"
          aria-label={mapDescription}
          className="relative aspect-8/5 bg-aib-land dark:bg-aib-land-dark"
        >
          <svg
            viewBox={`0 0 ${DEMO_MAP.width} ${DEMO_MAP.height}`}
            className="absolute inset-0 size-full"
            fill="none"
          >
            <path d={WOODS} className="fill-aib-wood dark:fill-aib-wood-dark" />
            <path d={LAKE} fill={color('water_point')} opacity={0.35} />
          </svg>
          <Contours className="text-aib-contour opacity-55 dark:text-aib-contour-dark" />
          <svg
            viewBox={`0 0 ${DEMO_MAP.width} ${DEMO_MAP.height}`}
            className="absolute inset-0 size-full"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d={ROAD}
              strokeWidth={13}
              className="stroke-aib-muted dark:stroke-black"
            />
            <path
              d={ROAD}
              strokeWidth={8}
              className="stroke-white dark:stroke-aib-muted-dark"
            />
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
              <path d="M735 330C715 385 660 430 592 462" />
              <path d="M622 420L588 464L644 468" />
            </g>
            <g
              className={cn(shown('wind'), 'dark:brightness-175')}
              stroke={color('wind')}
              strokeWidth={8}
            >
              <path d="M1080 85L935 180" />
              <path d="M950 140L932 182L978 180" />
            </g>
            <path
              className={shown('road_closed')}
              d={ROAD}
              pathLength={100}
              strokeDasharray="17 100"
              strokeDashoffset={-55}
              stroke={color('road_closed')}
              strokeWidth={11}
            />
          </svg>
          {demoEvents.map(event => (
            <span
              key={event.symbol}
              className={cn(
                'absolute flex -translate-1/2 rounded-[19%]',
                shown(event.symbol),
                event === current && 'ring-3 ring-white'
              )}
              style={{
                left: `${(event.x / DEMO_MAP.width) * 100}%`,
                top: `${(event.y / DEMO_MAP.height) * 100}%`,
              }}
            >
              <TacticalBadge
                symbol={event.symbol}
                className="size-6 sm:size-9"
              />
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-1 p-2 sm:flex-row sm:items-center sm:gap-5 sm:p-3 sm:pr-5">
          <div className="flex flex-1 items-center gap-1">
            <button
              type="button"
              className={stepButtonClass}
              aria-label={demo.previous}
              aria-disabled={step === 1}
              onClick={() => goTo(step - 1)}
            >
              <AppIcon name="previous" size={20} />
            </button>
            <input
              type="range"
              min={1}
              max={demoEvents.length}
              value={step}
              onChange={event => setStep(event.target.valueAsNumber)}
              aria-label={demo.timeline}
              aria-valuetext={`${current.time}, ${symbols[current.symbol]}`}
              className={cn(
                focusRingSurfaceClass,
                'h-11 min-w-0 flex-1 rounded-aib-sm accent-aib-fg dark:accent-aib-fg-inverse'
              )}
            />
            <button
              type="button"
              className={stepButtonClass}
              aria-label={demo.next}
              aria-disabled={step === demoEvents.length}
              onClick={() => goTo(step + 1)}
            >
              <AppIcon name="next" size={20} />
            </button>
          </div>
          <p
            aria-live="polite"
            className="flex min-h-11 items-center gap-3 px-2 text-[0.9375rem] font-semibold sm:w-64"
          >
            <TacticalBadge symbol={current.symbol} className="size-7" />
            <span className="font-mono font-medium tabular-nums">
              {current.time}
            </span>
            {symbols[current.symbol]}
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-[0.8125rem] text-aib-muted dark:text-aib-muted-dark">
        {note}
      </figcaption>
    </figure>
  )
}
