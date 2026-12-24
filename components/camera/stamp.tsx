import { demoStamp } from '@/lib/camera/demo-stamp'
import type { AibLocale } from '@/lib/locale'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

export function Stamp({
  locale,
  activeLine = null,
  className,
}: {
  locale: AibLocale
  activeLine?: number | null
  className: string
}) {
  const lines = [
    demoStamp.dateTime,
    demoStamp.coordinates,
    demoStamp.readings,
    uiCopy(locale).demo.place,
  ]

  return (
    <div
      aria-hidden
      className={cn('absolute leading-[1.4] font-semibold', className)}
    >
      {lines.map((line, index) => (
        <p
          key={line}
          className={cn(
            'transition-opacity duration-300 motion-reduce:transition-none',
            activeLine !== null && activeLine !== index && 'opacity-35'
          )}
        >
          {line}
        </p>
      ))}
    </div>
  )
}
