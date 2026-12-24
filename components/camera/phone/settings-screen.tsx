import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSyncExternalStore, type ReactNode } from 'react'
import {
  pressableClass,
  ScreenHeader,
  screenClass,
} from '@/components/camera/phone/controls'
import {
  aibLocaleHref,
  LOCALE_LABELS,
  pathWithoutLocale,
  type AibLocale,
} from '@/lib/locale'
import {
  applyThemePreference,
  readThemePreference,
  subscribeThemePreference,
  type ThemePreference,
} from '@/lib/theme'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

const labelClass =
  'mt-5 mb-2 text-[calc(13*var(--pt))] font-medium text-aib-muted dark:text-aib-muted-dark'

const segmentClass = (active: boolean) =>
  cn(
    pressableClass,
    'flex min-h-9 flex-1 items-center justify-center rounded-[calc(12*var(--pt))] text-[calc(13*var(--pt))] font-medium after:inset-x-0 after:inset-y-[-0.6rem]',
    active
      ? 'bg-aib-fg text-aib-fg-inverse dark:bg-aib-fg-inverse dark:text-aib-fg'
      : 'text-aib-track-idle dark:text-aib-track-idle-dark'
  )

function Segments({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <p aria-hidden className={labelClass}>
        {label}
      </p>
      <div
        role="group"
        aria-label={label}
        className="flex gap-0.5 rounded-[calc(12*var(--pt))] bg-aib-track p-0.75 dark:bg-aib-track-dark"
      >
        {children}
      </div>
    </>
  )
}

export function SettingsScreen({ locale }: { locale: AibLocale }) {
  const { phone: copy, ...chrome } = uiCopy(locale)
  const path = pathWithoutLocale(usePathname())
  const theme = useSyncExternalStore(
    subscribeThemePreference,
    readThemePreference,
    () => 'system' as ThemePreference
  )
  const themes: { value: ThemePreference; label: string }[] = [
    { value: 'system', label: copy.themeSystem },
    { value: 'light', label: chrome.themeLight },
    { value: 'dark', label: chrome.themeDark },
  ]

  return (
    <div className={screenClass}>
      <ScreenHeader title={copy.settings} />
      <Segments label={chrome.languageLabel}>
        {(['it', 'en'] as const).map(code => (
          <Link
            key={code}
            href={aibLocaleHref(path, code)}
            hrefLang={code}
            lang={code}
            scroll={false}
            aria-current={code === locale ? 'true' : undefined}
            className={segmentClass(code === locale)}
          >
            {LOCALE_LABELS[code]}
          </Link>
        ))}
      </Segments>
      <Segments label={chrome.themeLabel}>
        {themes.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={theme === value}
            className={segmentClass(theme === value)}
            onClick={() => applyThemePreference(value)}
          >
            {label}
          </button>
        ))}
      </Segments>
      <p className={labelClass}>{copy.permissions}</p>
      <ul className="rounded-[calc(16*var(--pt))] bg-aib-surface px-4 text-[calc(15*var(--pt))] dark:bg-aib-surface-dark">
        {[copy.camera, copy.location, copy.photos].map(permission => (
          <li
            key={permission}
            className="flex h-13 items-center justify-between border-t border-aib-border font-medium first:border-t-0 dark:border-aib-border-dark"
          >
            {permission}
            <span className="text-aib-muted dark:text-aib-muted-dark">
              {copy.allowed}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
