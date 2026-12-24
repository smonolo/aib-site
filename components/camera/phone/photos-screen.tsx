import {
  pressableClass,
  ScreenHeader,
  screenClass,
} from '@/components/camera/phone/controls'
import { Thumb, type Shot } from '@/components/camera/phone/shots'
import type { AibLocale } from '@/lib/locale'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

export function photoLabel(template: string, index: number, total: number) {
  return template
    .replace('{n}', String(index + 1))
    .replace('{total}', String(total))
}

export function PhotosScreen({
  locale,
  shots,
  focusedShot,
  onOpen,
}: {
  locale: AibLocale
  shots: Shot[]
  focusedShot: number | null
  onOpen: (index: number) => void
}) {
  const copy = uiCopy(locale).phone

  return (
    <div className={screenClass}>
      <ScreenHeader title={copy.photos} />
      <p className="mt-3 text-[calc(13*var(--pt))] font-semibold text-aib-muted dark:text-aib-muted-dark">
        {copy.today}
      </p>
      <ul className="mt-2 grid grid-cols-3 gap-0.5">
        {shots.map((shot, index) => (
          <li key={shot.id} className="aspect-square">
            <button
              type="button"
              autoFocus={index === focusedShot}
              aria-label={photoLabel(copy.photo, index, shots.length)}
              className={cn(pressableClass, 'block size-full')}
              onClick={() => onOpen(index)}
            >
              <Thumb shot={shot} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
