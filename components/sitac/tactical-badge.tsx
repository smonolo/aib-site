import { tacticalSymbols, type TacticalSymbolId } from '@/lib/sitac/symbols'
import { cn } from '@/lib/utils'

export function TacticalBadge({
  symbol,
  className,
}: {
  symbol: TacticalSymbolId
  className?: string
}) {
  const { color, Icon } = tacticalSymbols[symbol]
  return (
    <span
      aria-hidden
      className={cn(
        'inline-flex size-8 shrink-0 items-center justify-center rounded-[19%] text-white',
        className
      )}
      style={{ backgroundColor: color }}
    >
      <Icon size="56%" color="currentColor" strokeWidth={2.25} />
    </span>
  )
}
