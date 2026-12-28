'use client'

import { useState } from 'react'
import { AppIcon } from '@/components/icons/app-icon'
import { SymbolDialog } from '@/components/sitac/symbol-dialog'
import { TacticalBadge } from '@/components/sitac/tactical-badge'
import { focusRingSurfaceClass } from '@/lib/focus'
import type { AibLocale } from '@/lib/locale'
import { aibSitacCopy } from '@/lib/sitac/copy'
import { tacticalSymbolIds, type TacticalSymbolId } from '@/lib/sitac/symbols'
import { cellClass, cellGridClass } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function SymbolGrid({ locale }: { locale: AibLocale }) {
  const [selected, setSelected] = useState<TacticalSymbolId | null>(null)
  const { symbols } = aibSitacCopy(locale)

  return (
    <>
      <ul
        className={cn(
          cellGridClass,
          'mt-8 grid-cols-2 sm:mt-10 md:grid-cols-5'
        )}
      >
        {tacticalSymbolIds.map(symbol => (
          <li key={symbol} className={cellClass}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setSelected(symbol)}
              className={cn(
                focusRingSurfaceClass,
                'group relative flex size-full flex-col items-center gap-4 px-3 py-7 text-center text-[0.9375rem] leading-tight font-semibold transition-colors hover:bg-aib-canvas focus-visible:ring-inset motion-reduce:transition-none sm:py-9 dark:hover:bg-aib-surface-muted-dark'
              )}
            >
              <AppIcon
                name="info"
                size={16}
                className="absolute top-3 right-3 text-aib-muted opacity-60 transition-opacity group-hover:opacity-100 motion-reduce:transition-none dark:text-aib-muted-dark"
              />
              <TacticalBadge
                symbol={symbol}
                className="size-14 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-active:scale-95 motion-reduce:transition-none"
              />
              {symbols[symbol]}
            </button>
          </li>
        ))}
      </ul>
      <SymbolDialog
        locale={locale}
        symbol={selected}
        onSelect={setSelected}
        onClose={() => setSelected(null)}
      />
    </>
  )
}
