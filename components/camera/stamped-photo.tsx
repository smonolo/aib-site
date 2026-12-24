import { WildfirePhoto } from '@/components/brand/wildfire-photo'
import { demoStamp } from '@/lib/camera/demo-stamp'
import type { AibLocale } from '@/lib/locale'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

export function StampedPhoto({
  locale,
  sizes,
  priority,
  alternate,
  className,
  stampClassName,
}: {
  locale: AibLocale
  sizes: string
  priority?: boolean
  alternate?: boolean
  className?: string
  stampClassName: string
}) {
  const { demo } = uiCopy(locale)
  const lines = [
    demoStamp.dateTime,
    demoStamp.coordinates,
    demoStamp.readings,
    demo.place,
  ]

  return (
    <div className={cn('@container relative overflow-hidden', className)}>
      <WildfirePhoto
        alt={demo.photoAlt}
        sizes={sizes}
        priority={priority}
        alternate={alternate}
        className="object-[82%_center]"
      />
      <div
        aria-hidden
        className={cn(
          'absolute top-[4cqw] left-[4cqw] leading-[1.4] font-semibold text-white [text-shadow:0.05em_0.05em_0.1em_rgb(0_0_0/0.7),0_0_0.6em_rgb(0_0_0/0.45)]',
          stampClassName
        )}
      >
        {lines.map(line => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  )
}
