'use client'

import { useEffect, useState } from 'react'
import { AppIcon } from '@/components/icons/app-icon'
import { IncidentMarks } from '@/components/sitac/incident-marks'
import { MapSheet } from '@/components/sitac/map-sheet'
import { SymbolDialog } from '@/components/sitac/symbol-dialog'
import { TerrainMap } from '@/components/sitac/terrain-map'
import { TacticalBadge } from '@/components/sitac/tactical-badge'
import {
  focusRingClass,
  focusRingSurfaceClass,
  touchTargetClass,
} from '@/lib/focus'
import type { AibLocale } from '@/lib/locale'
import { aibSitacCopy } from '@/lib/sitac/copy'
import { demoEvents } from '@/lib/sitac/demo-incident'
import type { TacticalSymbolId } from '@/lib/sitac/symbols'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

const REPLAY_STEP_MS = 1000

const stepButtonClass = cn(
  touchTargetClass,
  focusRingSurfaceClass,
  'inline-flex items-center justify-center rounded-aib-sm transition-colors hover:bg-aib-surface-muted aria-disabled:opacity-40 aria-disabled:hover:bg-transparent motion-reduce:transition-none dark:hover:bg-aib-surface-muted-dark dark:aria-disabled:hover:bg-transparent'
)

export function IncidentMap({ locale }: { locale: AibLocale }) {
  const [step, setStep] = useState(demoEvents.length)
  const [playing, setPlaying] = useState(false)
  const [infoSymbol, setInfoSymbol] = useState<TacticalSymbolId | null>(null)
  const { symbols, demo } = aibSitacCopy(locale)
  const { note } = uiCopy(locale).demo
  const current = demoEvents[step - 1]
  const visible = new Set<TacticalSymbolId>(
    demoEvents.slice(0, step).map(event => event.symbol)
  )
  const goTo = (next: number) => {
    setPlaying(false)
    setStep(Math.min(Math.max(next, 1), demoEvents.length))
  }
  const togglePlaying = () => {
    if (!playing && step === demoEvents.length) setStep(1)
    setPlaying(!playing)
  }

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      setStep(step + 1)
      if (step + 1 === demoEvents.length) setPlaying(false)
    }, REPLAY_STEP_MS)
    return () => window.clearTimeout(timer)
  }, [playing, step])

  const mapDescription = `${demo.mapAlt} ${demo.visibleMarks}: ${[...visible].map(id => symbols[id]).join(', ')}.`
  const selectMark = (symbol: TacticalSymbolId) =>
    goTo(demoEvents.findIndex(event => event.symbol === symbol) + 1)

  return (
    <figure>
      <div className="overflow-hidden rounded-aib bg-aib-surface dark:bg-aib-surface-dark">
        <MapSheet label={mapDescription}>
          <TerrainMap />
          <IncidentMarks
            visible={visible}
            current={current.symbol}
            badgeClassName="size-6 sm:size-9"
            onSelect={selectMark}
          />
        </MapSheet>

        <div className="flex flex-col gap-1 p-2 sm:flex-row sm:items-center sm:gap-5 sm:p-3 sm:pr-3">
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
              onChange={event => goTo(event.target.valueAsNumber)}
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
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              setPlaying(false)
              setInfoSymbol(current.symbol)
            }}
            className={cn(
              focusRingSurfaceClass,
              'flex min-h-11 items-center gap-3 rounded-aib-sm px-2 text-left text-[0.9375rem] font-semibold transition-colors hover:bg-aib-surface-muted motion-reduce:transition-none sm:w-68 dark:hover:bg-aib-surface-muted-dark'
            )}
          >
            <TacticalBadge symbol={current.symbol} className="size-7" />
            <span aria-live={playing ? 'off' : 'polite'} className="flex gap-3">
              <span className="font-mono font-medium tabular-nums">
                {current.time}
              </span>
              {symbols[current.symbol]}
            </span>
            <AppIcon
              name="info"
              size={18}
              className="ml-auto text-aib-muted dark:text-aib-muted-dark"
            />
          </button>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-6 text-[0.8125rem] text-aib-muted xl:px-22 dark:text-aib-muted-dark">
        {note}
        <button
          type="button"
          onClick={togglePlaying}
          className={cn(
            touchTargetClass,
            focusRingClass,
            'inline-flex items-center gap-2 rounded-aib-sm text-[0.9375rem] font-semibold text-aib-fg transition-opacity hover:opacity-70 motion-reduce:transition-none dark:text-aib-fg-inverse'
          )}
        >
          <AppIcon name={playing ? 'pause' : 'play'} size={18} />
          {playing ? demo.pause : demo.replay}
        </button>
      </figcaption>
      <SymbolDialog
        locale={locale}
        symbol={infoSymbol}
        onSelect={symbol => {
          setInfoSymbol(symbol)
          selectMark(symbol)
        }}
        onClose={() => setInfoSymbol(null)}
      />
    </figure>
  )
}
