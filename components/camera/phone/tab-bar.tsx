import { PhoneIcon, pressableClass } from '@/components/camera/phone/controls'
import type { AppIconName } from '@/components/icons/app-icon'
import type { AibLocale } from '@/lib/locale'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

const TABS = [
  { id: 'camera', icon: 'camera' },
  { id: 'map', icon: 'mapPoint' },
  { id: 'photos', icon: 'gallery' },
  { id: 'settings', icon: 'settings' },
] as const satisfies { id: string; icon: AppIconName }[]

export type PhoneTab = (typeof TABS)[number]['id']

export function TabBar({
  locale,
  tab,
  onSelect,
}: {
  locale: AibLocale
  tab: PhoneTab
  onSelect: (tab: PhoneTab) => void
}) {
  const copy = uiCopy(locale).phone
  const active = TABS.findIndex(({ id }) => id === tab)

  return (
    <div
      role="group"
      aria-label={copy.tabs}
      className="absolute inset-x-7 bottom-5.25 z-2 h-15.5 rounded-full bg-white/65 p-1 shadow-[0_0.25rem_1.25rem_rgb(0_0_0/0.14)] ring-1 ring-black/5 backdrop-blur-md backdrop-saturate-150 dark:bg-neutral-800/60 dark:ring-white/12"
    >
      <div className="relative flex size-full">
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 w-1/4 rounded-full bg-black/8 transition-transform duration-300 ease-out motion-reduce:transition-none dark:bg-white/14"
          style={{ transform: `translateX(${active * 100}%)` }}
        />
        {TABS.map(({ id, icon }) => (
          <button
            key={id}
            type="button"
            aria-label={copy[id]}
            aria-pressed={id === tab}
            className={cn(
              pressableClass,
              'flex flex-1 items-center justify-center rounded-full after:inset-x-0 after:inset-y-[-0.3125rem]',
              id !== tab && 'text-aib-muted dark:text-aib-muted-dark'
            )}
            onClick={() => onSelect(id)}
          >
            <PhoneIcon
              name={icon}
              className="size-6.5"
              strokeWidth={id === tab ? 2.25 : 1.75}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
