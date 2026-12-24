import { WildfirePhoto } from '@/components/brand/wildfire-photo'
import { StampedPhoto } from '@/components/camera/stamped-photo'
import { StatusBar } from '@/components/camera/status-bar'
import { AppIcon, type AppIconName } from '@/components/icons/app-icon'
import type { AibLocale } from '@/lib/locale'
import { cn } from '@/lib/utils'

const TABS: AppIconName[] = ['camera', 'mapPoint', 'gallery', 'settings']

const chromeButtonClass =
  'flex size-8 items-center justify-center rounded-full bg-aib-surface-muted text-[0.6875rem] font-semibold tabular-nums dark:bg-aib-surface-muted-dark'

const sideButtonClass = 'absolute w-0.75 rounded-full bg-neutral-700'

export function Viewfinder({ locale }: { locale: AibLocale }) {
  return (
    <div className="relative w-[17.5rem] max-w-full rounded-[2.875rem] bg-black p-2 shadow-[0_1.5rem_4rem_rgb(0_0_0/0.4)] ring-1 ring-neutral-600">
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
          <div className="flex gap-1.5 px-3 pt-1 pb-2.5">
            <span className={cn(chromeButtonClass, 'mr-auto')}>
              <AppIcon name="flash" size={16} />
            </span>
            <span className={chromeButtonClass}>
              <AppIcon name="target" size={16} />
            </span>
            <span className={chromeButtonClass}>
              <AppIcon name="sliders" size={16} />
            </span>
          </div>
        </div>
        <StampedPhoto
          locale={locale}
          sizes="720px"
          priority
          className="aspect-3/4"
          stampClassName="text-[4.3cqw]"
        />
        <div aria-hidden>
          <div className="grid grid-cols-3 items-center px-5 py-3">
            <span className="relative size-10 overflow-hidden rounded-[0.5rem] ring-1 ring-black/20 dark:ring-white/40">
              <WildfirePhoto
                alternate
                sizes="120px"
                className="object-[78%_center]"
              />
            </span>
            <span className="flex size-14 items-center justify-center justify-self-center rounded-full border-3 border-current">
              <span className="size-11 rounded-full bg-current" />
            </span>
            <span className={cn(chromeButtonClass, 'justify-self-end')}>
              1×
            </span>
          </div>
          <div className="flex justify-around px-3">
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
          <span className="mx-auto mt-2.5 mb-2 block h-1 w-24 rounded-full bg-current" />
        </div>
      </div>
    </div>
  )
}
