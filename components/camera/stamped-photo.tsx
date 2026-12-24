import Image from 'next/image'
import type { ReactNode } from 'react'
import { demoStamp } from '@/lib/camera/demo-stamp'
import type { AibLocale } from '@/lib/locale'
import { photos, type PhotoId } from '@/lib/photos'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

export function StampedPhoto({
  photo,
  locale,
  sizes,
  priority,
  zoom = 1,
  className,
  stampClassName,
  children,
}: {
  photo: PhotoId
  locale: AibLocale
  sizes: string
  priority?: boolean
  zoom?: number
  className?: string
  stampClassName: string
  children?: ReactNode
}) {
  const { demo, photos: photoCopy } = uiCopy(locale)
  const lines = [
    demoStamp.dateTime,
    demoStamp.coordinates,
    demoStamp.readings,
    demo.place,
  ]

  return (
    <div className={cn('@container relative overflow-hidden', className)}>
      <Image
        src={photos[photo].src}
        alt={`${photoCopy.alt[photo]} ${photoCopy.stampAlt}`}
        sizes={sizes}
        fill
        loading="lazy"
        fetchPriority={priority ? 'high' : 'auto'}
        className="origin-[52%_88%] object-cover transition-transform duration-300 motion-reduce:transition-none"
        style={{ transform: `scale(${zoom})` }}
      />
      {children}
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
