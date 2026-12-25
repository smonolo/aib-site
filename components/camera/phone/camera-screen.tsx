import {
  chromeButtonClass,
  InertControls,
  PhoneIcon,
  pressableClass,
} from '@/components/camera/phone/controls'
import { Thumb, type Shot } from '@/components/camera/phone/shots'
import { StampedPhoto } from '@/components/camera/stamped-photo'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { AibLocale } from '@/lib/locale'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

const ZOOM_LEVELS = [1, 2, 3]

export function CameraScreen({
  locale,
  zoom,
  onZoom,
  flashOn,
  onFlash,
  busy,
  taken,
  lastShot,
  focusLastShot,
  onShoot,
  onOpenLast,
}: {
  locale: AibLocale
  zoom: number
  onZoom: (zoom: number) => void
  flashOn: boolean
  onFlash: () => void
  busy: boolean
  taken: number
  lastShot: Shot
  focusLastShot: boolean
  onShoot: () => void
  onOpenLast: () => void
}) {
  const copy = uiCopy(locale).phone

  return (
    <div className="absolute inset-0">
      <div className="absolute inset-x-5 top-17.5 z-1 flex justify-between">
        <button
          type="button"
          aria-label={copy.flash}
          aria-pressed={flashOn}
          className={cn(
            chromeButtonClass,
            flashOn &&
              'bg-yellow-400 text-aib-fg dark:bg-yellow-400 dark:text-aib-fg'
          )}
          onClick={onFlash}
        >
          <PhoneIcon name={flashOn ? 'flash' : 'flashOff'} />
        </button>
        <InertControls />
      </div>
      <StampedPhoto
        photo="smokeColumn"
        zoom={zoom}
        locale={locale}
        sizes="800px"
        priority
        className="absolute! inset-x-0 top-31 aspect-3/4"
        stampClassName="text-[4.3cqw]"
      >
        {taken > 0 ? (
          <span
            key={taken}
            aria-hidden
            className="pointer-events-none absolute inset-0 animate-shutter bg-white opacity-0 motion-reduce:hidden"
          />
        ) : null}
      </StampedPhoto>
      <div className="absolute inset-x-7 top-[calc(686*var(--pt))] flex h-18.5 items-center justify-between">
        <button
          type="button"
          autoFocus={focusLastShot}
          aria-label={copy.openLastPhoto}
          className={cn(
            pressableClass,
            'size-13 rounded-[calc(10*var(--pt))] after:inset-[-0.375rem]'
          )}
          onClick={onOpenLast}
        >
          <Thumb
            shot={lastShot}
            className="rounded-[calc(10*var(--pt))] ring-1 ring-black/15 dark:ring-white/30"
          />
        </button>
        <button
          type="button"
          aria-label={copy.shutter}
          aria-disabled={busy}
          className={cn(
            pressableClass,
            'group absolute left-1/2 flex size-18.5 -translate-x-1/2 items-center justify-center rounded-full border-[calc(4*var(--pt))] border-current hover:opacity-100 aria-disabled:opacity-70'
          )}
          onClick={onShoot}
        >
          <span className="size-15 rounded-full bg-current transition-transform group-active:scale-90 motion-reduce:transition-none" />
        </button>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger
            aria-label={`${zoom}×, ${copy.zoom}`}
            className={chromeButtonClass}
          >
            {zoom}×
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="top"
            sideOffset={14}
            aria-label={copy.zoom}
            className="min-w-24"
          >
            <DropdownMenuRadioGroup value={zoom} onValueChange={onZoom}>
              {ZOOM_LEVELS.map(level => (
                <DropdownMenuRadioItem
                  key={level}
                  value={level}
                  closeOnClick
                  className="tabular-nums"
                >
                  {level}×
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
