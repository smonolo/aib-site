import {
  chromeButtonClass,
  PhoneIcon,
  pressableClass,
} from '@/components/camera/phone/controls'
import { PhoneMap } from '@/components/camera/phone/phone-map'
import { photoLabel } from '@/components/camera/phone/photos-screen'
import { Thumb, type Shot } from '@/components/camera/phone/shots'
import { StampedPhoto } from '@/components/camera/stamped-photo'
import type { AibLocale } from '@/lib/locale'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

export function PhotoScreen({
  locale,
  shots,
  selected,
  onSelect,
  onBack,
}: {
  locale: AibLocale
  shots: Shot[]
  selected: number
  onSelect: (index: number) => void
  onBack: () => void
}) {
  const copy = uiCopy(locale).phone
  const shot = shots[selected]
  const frameClass = 'absolute! inset-x-0 top-37 aspect-3/4'

  return (
    <div className="absolute inset-0">
      <div className="absolute inset-x-5 top-17.5 flex items-center">
        <button
          type="button"
          autoFocus
          aria-label={copy.back}
          className={chromeButtonClass}
          onClick={onBack}
        >
          <PhoneIcon name="previous" />
        </button>
        <p className="flex-1 pr-10 text-center text-[calc(17*var(--pt))] font-semibold">
          {copy.photos}
        </p>
      </div>
      {shot.photo === 'map' ? (
        <div role="img" aria-label={copy.mapAlt} className={frameClass}>
          <PhoneMap stampLocale={locale} />
        </div>
      ) : (
        <StampedPhoto
          key={shot.id}
          photo={shot.photo}
          zoom={shot.zoom}
          locale={locale}
          sizes="800px"
          className={frameClass}
          stampClassName="text-[4.3cqw]"
        />
      )}
      <div className="absolute inset-x-0 top-[calc(714*var(--pt))] flex justify-center gap-2">
        {shots.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-label={photoLabel(copy.photo, index, shots.length)}
            aria-pressed={index === selected}
            className={cn(
              pressableClass,
              'size-14 rounded-[calc(10*var(--pt))] after:-inset-x-1 after:inset-y-[-0.25rem] aria-[pressed=false]:opacity-50'
            )}
            onClick={() => onSelect(index)}
          >
            <Thumb shot={item} className="rounded-[calc(10*var(--pt))]" />
          </button>
        ))}
      </div>
    </div>
  )
}
