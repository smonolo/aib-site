import {
  InertControls,
  PhoneIcon,
  pressableClass,
  ScreenHeader,
  screenClass,
} from '@/components/camera/phone/controls'
import { PhoneMap } from '@/components/camera/phone/phone-map'
import { demoStamp } from '@/lib/camera/demo-stamp'
import type { AibLocale } from '@/lib/locale'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

const actionClass = cn(
  pressableClass,
  'flex h-13 flex-1 items-center justify-center gap-2 rounded-[calc(16*var(--pt))] text-[calc(15*var(--pt))] font-semibold after:inset-[-0.2rem]'
)
const secondaryClass = 'bg-aib-surface-muted dark:bg-aib-surface-muted-dark'

const MAPS_URL = `https://maps.apple.com/?ll=${demoStamp.position}&q=${demoStamp.position}`

export function MapScreen({
  locale,
  onSave,
  onCopied,
}: {
  locale: AibLocale
  onSave: () => void
  onCopied: () => void
}) {
  const { phone: copy, demo, opensInNewTab } = uiCopy(locale)

  const copyStamp = async () => {
    await navigator.clipboard.writeText(
      [
        demoStamp.dateTime,
        demoStamp.coordinates,
        demoStamp.readings,
        demo.place,
      ].join('\n')
    )
    onCopied()
  }

  return (
    <div className={cn(screenClass, 'pb-24.5')}>
      <ScreenHeader title={copy.map}>
        <InertControls />
      </ScreenHeader>
      <div
        role="img"
        aria-label={copy.mapAlt}
        className="relative mt-3 flex-1 overflow-hidden rounded-[calc(16*var(--pt))]"
      >
        <PhoneMap stampLocale={locale} />
      </div>
      <div className="mt-4 flex">
        <button
          type="button"
          className={cn(
            actionClass,
            'bg-aib-fg text-aib-fg-inverse dark:bg-aib-fg-inverse dark:text-aib-fg'
          )}
          onClick={onSave}
        >
          <PhoneIcon name="camera" />
          {copy.saveMap}
        </button>
      </div>
      <div className="mt-2.5 flex gap-2.5">
        <button
          type="button"
          className={cn(actionClass, secondaryClass)}
          onClick={copyStamp}
        >
          <PhoneIcon name="copy" />
          {copy.copy}
        </button>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${copy.openInMaps} (${opensInNewTab})`}
          className={cn(actionClass, secondaryClass)}
        >
          <PhoneIcon name="external" />
          {copy.openInMaps}
        </a>
      </div>
    </div>
  )
}
