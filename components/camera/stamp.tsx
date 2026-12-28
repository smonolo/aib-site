import { demoStamp } from '@/lib/camera/demo-stamp'
import type { AibLocale } from '@/lib/locale'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

const LINE_DELAY_MS = 180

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
          style={{ transitionDelay: `0ms, ${index * LINE_DELAY_MS}ms` }}
          className={cn(
            'transition-[opacity,clip-path] duration-300 [clip-path:inset(-0.5em)] group-data-pending/arrival:[clip-path:inset(-0.5em_100%_-0.5em_-0.5em)] motion-reduce:transition-none',
            activeLine !== null && activeLine !== index && 'opacity-35'
          )}
        >
          {line}
        </p>
      ))}
    </div>
  )
}
