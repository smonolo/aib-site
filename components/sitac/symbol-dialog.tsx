'use client'

import { useState } from 'react'
import { AppIcon } from '@/components/icons/app-icon'
import { IncidentMarks } from '@/components/sitac/incident-marks'
import { TacticalBadge } from '@/components/sitac/tactical-badge'
import { MapCrop, TerrainMap } from '@/components/sitac/terrain-map'
import { Dialog, DialogTitle } from '@/components/ui/dialog'
import { focusRingSurfaceClass, touchTargetClass } from '@/lib/focus'
import type { AibLocale } from '@/lib/locale'
import { aibSitacCopy } from '@/lib/sitac/copy'
import { demoEvents } from '@/lib/sitac/demo-incident'
import {
  tacticalSymbolIds,
  tacticalSymbols,
  type TacticalSymbolId,
} from '@/lib/sitac/symbols'
import { bodyClass, h3Class } from '@/lib/styles'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

const CLOSE_UP = 2.4
const everySymbol = new Set(tacticalSymbolIds)

const stepClass = cn(
  touchTargetClass,
  focusRingSurfaceClass,
  'flex items-center justify-center rounded-aib-sm transition-colors hover:bg-aib-surface-muted motion-reduce:transition-none dark:hover:bg-aib-surface-muted-dark'
)

export function SymbolDialog({
  locale,
  symbol,
  onSelect,
  onClose,
}: {
  locale: AibLocale
  symbol: TacticalSymbolId | null
  onSelect: (symbol: TacticalSymbolId) => void
  onClose: () => void
}) {
  const { symbols, symbolInfo } = aibSitacCopy(locale)
  const [lastSymbol, setLastSymbol] = useState<TacticalSymbolId>('hotspot')
  if (symbol && symbol !== lastSymbol) setLastSymbol(symbol)
  const shown = symbol ?? lastSymbol
  const index = tacticalSymbolIds.indexOf(shown)
  const total = tacticalSymbolIds.length
  const { geometry } = tacticalSymbols[shown]
  const place = demoEvents.find(event => event.symbol === shown)!
  const step = (offset: number) =>
    onSelect(tacticalSymbolIds[(index + offset + total) % total])

  return (
    <Dialog
      open={symbol !== null}
      onClose={onClose}
      closeLabel={symbolInfo.close}
    >
      <div
        role="img"
        aria-label={symbolInfo.mapAlt.replace('{symbol}', symbols[shown])}
        className="relative aspect-8/5 overflow-hidden short:aspect-3/1"
      >
        <MapCrop x={place.x} y={place.y} zoom={CLOSE_UP}>
          <TerrainMap />
          <IncidentMarks
            visible={everySymbol}
            current={shown}
            dimOthers
            badgeClassName="size-9"
          />
        </MapCrop>
      </div>
      <div className="p-5 sm:p-6">
        <div aria-live="polite">
          <div className="flex items-center gap-3">
            <TacticalBadge symbol={shown} className="size-11" />
            <div>
              <DialogTitle className="text-[1.25rem] leading-tight font-bold tracking-[-0.02em]">
                {symbols[shown]}
              </DialogTitle>
              <p className="text-[0.8125rem] text-aib-muted dark:text-aib-muted-dark">
                {symbolInfo.drawnAs[geometry]}
              </p>
            </div>
          </div>
          <h3 className={cn(h3Class, 'mt-5')}>{symbolInfo.purposeTitle}</h3>
          <p className={bodyClass}>{symbolInfo.purpose[shown]}</p>
          <h3 className={cn(h3Class, 'mt-4')}>{symbolInfo.howTitle}</h3>
          <p className={cn(bodyClass, 'min-h-[4.5rem]')}>
            {symbolInfo.how[geometry]}
          </p>
        </div>
        <div className="mt-4 -mb-2 flex items-center justify-between border-t border-aib-border pt-2 text-[0.8125rem] text-aib-muted dark:border-aib-border-dark dark:text-aib-muted-dark">
          <button
            type="button"
            aria-label={symbolInfo.previous}
            className={cn(stepClass, '-ml-3')}
            onClick={() => step(-1)}
          >
            <AppIcon name="previous" size={20} />
          </button>
          <span className="min-w-0 text-center">
            {index + 1} / {total} · {uiCopy(locale).demo.note}
          </span>
          <button
            type="button"
            aria-label={symbolInfo.next}
            className={cn(stepClass, '-mr-3')}
            onClick={() => step(1)}
          >
            <AppIcon name="next" size={20} />
          </button>
        </div>
      </div>
    </Dialog>
  )
}
