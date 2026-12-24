'use client'

import Image from 'next/image'
import { useState } from 'react'
import { StampedPhoto } from '@/components/camera/stamped-photo'
import { StatusBar } from '@/components/camera/status-bar'
import { AppIcon, type AppIconName } from '@/components/icons/app-icon'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { focusRingClass } from '@/lib/focus'
import type { AibLocale } from '@/lib/locale'
import { photos, type PhotoId } from '@/lib/photos'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

type Shot = { id: number; photo: PhotoId; zoom: number }

const TABS: AppIconName[] = ['camera', 'mapPoint', 'gallery', 'settings']
const ZOOM_LEVELS = [1, 2, 3]
const SHUTTER_BUSY_MS = 400
const MAX_SHOTS = 5

const chromeClass =
  'flex size-8 items-center justify-center rounded-full bg-aib-surface-muted text-[0.6875rem] font-semibold tabular-nums dark:bg-aib-surface-muted-dark'

const pressableClass = cn(
  focusRingClass,
  'relative cursor-pointer touch-manipulation transition-opacity after:absolute hover:opacity-70 motion-reduce:transition-none'
)

const chromeButtonClass = cn(chromeClass, pressableClass, 'after:-inset-1.5')

const thumbButtonClass = cn(pressableClass, 'size-10 rounded-[0.5rem]')

const sideButtonClass = 'absolute w-0.75 rounded-full bg-neutral-700'

function Thumb({ shot }: { shot: Shot }) {
  return (
    <span className="absolute inset-0 overflow-hidden rounded-[0.5rem] ring-1 ring-black/20 dark:ring-white/40">
      <Image
        src={photos[shot.photo].src}
        alt=""
        fill
        sizes="120px"
        className="origin-[52%_88%] object-cover"
        style={{ transform: `scale(${shot.zoom})` }}
      />
    </span>
  )
}

export function Viewfinder({ locale }: { locale: AibLocale }) {
  const copy = uiCopy(locale).phone
  const [flashOn, setFlashOn] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [busy, setBusy] = useState(false)
  const [shots, setShots] = useState<Shot[]>([
    { id: 0, photo: 'lasConchas', zoom: 1 },
  ])
  const [selected, setSelected] = useState(0)
  const [view, setView] = useState<'camera' | 'photo' | 'returned'>('camera')
  const reviewing = view === 'photo'
  const shotCount = shots[0].id

  const takePhoto = () => {
    if (busy) return
    setBusy(true)
    setShots(current =>
      [
        { id: current[0].id + 1, photo: 'smokeColumn' as const, zoom },
        ...current,
      ].slice(0, MAX_SHOTS)
    )
    window.setTimeout(() => setBusy(false), SHUTTER_BUSY_MS)
  }

  return (
    <div
      role="group"
      aria-label={copy.label}
      className="relative w-[17.5rem] max-w-full rounded-[2.875rem] bg-black p-2 shadow-[0_1.5rem_4rem_rgb(0_0_0/0.4)] ring-1 ring-neutral-600"
    >
      <span
        aria-hidden
        className={cn(sideButtonClass, 'top-28 -left-0.75 h-12')}
      />
      <span
        aria-hidden
        className={cn(sideButtonClass, 'top-44 -left-0.75 h-12')}
      />
      <span
        aria-hidden
        className={cn(sideButtonClass, 'top-36 -right-0.75 h-18')}
      />
      <div className="overflow-hidden rounded-[2.375rem] bg-aib-canvas text-aib-fg dark:bg-aib-canvas-inverse dark:text-aib-fg-inverse">
        <div aria-hidden>
          <StatusBar />
        </div>
        <div className="flex h-11.5 items-center gap-1.5 px-3 pb-1.5">
          {reviewing ? (
            <>
              <button
                key="back"
                type="button"
                autoFocus
                aria-label={copy.back}
                className={chromeButtonClass}
                onClick={() => setView('returned')}
              >
                <AppIcon name="previous" size={16} />
              </button>
              <p className="flex-1 pr-9.5 text-center text-[0.8125rem] font-semibold">
                {copy.photos}
              </p>
            </>
          ) : (
            <>
              <button
                key="flash"
                type="button"
                aria-label={copy.flash}
                aria-pressed={flashOn}
                className={cn(
                  chromeButtonClass,
                  'mr-auto',
                  flashOn &&
                    'bg-yellow-400 text-aib-fg dark:bg-yellow-400 dark:text-aib-fg'
                )}
                onClick={() => setFlashOn(on => !on)}
              >
                <AppIcon name={flashOn ? 'flash' : 'flashOff'} size={16} />
              </button>
              <span aria-hidden className={chromeClass}>
                <AppIcon name="target" size={16} />
              </span>
              <span aria-hidden className={chromeClass}>
                <AppIcon name="sliders" size={16} />
              </span>
            </>
          )}
        </div>
        <StampedPhoto
          key={reviewing ? `photo-${shots[selected].id}` : 'camera'}
          photo={reviewing ? shots[selected].photo : 'smokeColumn'}
          zoom={reviewing ? shots[selected].zoom : zoom}
          locale={locale}
          sizes="800px"
          priority
          className="aspect-3/4"
          stampClassName="text-[4.3cqw]"
        >
          {!reviewing && shotCount > 0 ? (
            <span
              key={shotCount}
              aria-hidden
              className="pointer-events-none absolute inset-0 animate-shutter bg-white opacity-0 motion-reduce:hidden"
            />
          ) : null}
        </StampedPhoto>
        <div className="relative">
          {reviewing ? (
            <div className="absolute inset-x-0 top-5 z-1 flex justify-center gap-1.5">
              {shots.map((shot, index) => (
                <button
                  key={shot.id}
                  type="button"
                  aria-label={copy.photo
                    .replace('{n}', String(index + 1))
                    .replace('{total}', String(shots.length))}
                  aria-pressed={index === selected}
                  className={cn(
                    thumbButtonClass,
                    'after:-inset-x-0.75 after:-inset-y-1 aria-[pressed=false]:opacity-50'
                  )}
                  onClick={() => setSelected(index)}
                >
                  <Thumb shot={shot} />
                </button>
              ))}
            </div>
          ) : null}
          <div className={cn(reviewing && 'invisible')}>
            <div className="grid grid-cols-3 items-center px-5 py-3">
              <button
                key={view}
                type="button"
                autoFocus={view === 'returned'}
                aria-label={copy.openLastPhoto}
                className={cn(thumbButtonClass, 'after:-inset-0.5')}
                onClick={() => {
                  setSelected(0)
                  setView('photo')
                }}
              >
                <Thumb shot={shots[0]} />
              </button>
              <button
                type="button"
                aria-label={copy.shutter}
                aria-disabled={busy}
                className={cn(
                  pressableClass,
                  'group flex size-14 items-center justify-center justify-self-center rounded-full border-3 border-current hover:opacity-100 aria-disabled:opacity-70'
                )}
                onClick={takePhoto}
              >
                <span className="size-11 rounded-full bg-current transition-transform group-active:scale-90 motion-reduce:transition-none" />
              </button>
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger
                  aria-label={`${zoom}×, ${copy.zoom}`}
                  className={cn(chromeButtonClass, 'justify-self-end')}
                >
                  {zoom}×
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  side="top"
                  sideOffset={18}
                  aria-label={copy.zoom}
                  className="min-w-24"
                >
                  <DropdownMenuRadioGroup value={zoom} onValueChange={setZoom}>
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
            <div aria-hidden className="flex justify-around px-3">
              {TABS.map((tab, index) => (
                <span
                  key={tab}
                  className={cn(
                    'flex h-8 w-13 items-center justify-center rounded-full',
                    index === 0
                      ? 'bg-aib-surface-muted dark:bg-aib-surface-muted-dark'
                      : 'text-aib-muted dark:text-aib-muted-dark'
                  )}
                >
                  <AppIcon
                    name={tab}
                    size={18}
                    strokeWidth={index === 0 ? 2.25 : 1.75}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
        <span
          aria-hidden
          className="mx-auto mt-2.5 mb-2 block h-1 w-24 rounded-full bg-current"
        />
      </div>
      <p role="status" className="sr-only">
        {shotCount > 0 ? <span key={shotCount}>{copy.taken}</span> : null}
      </p>
    </div>
  )
}
