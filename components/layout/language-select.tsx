'use client'

import { CheckIcon } from '@solar-icons/react/linear/check'
import { usePathname } from 'next/navigation'
import { AppIcon } from '@/components/icons/app-icon'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { TriggerChevron } from '@/components/ui/trigger-chevron'
import { controlItemClass } from '@/lib/control-trigger'
import {
  aibLocaleHref,
  LOCALE_LABELS,
  pathWithoutLocale,
  type AibLocale,
} from '@/lib/locale'
import { uiCopy } from '@/lib/ui-copy'
import { useSiteLocale } from '@/lib/use-site-locale'
import { cn } from '@/lib/utils'

const LOCALES: AibLocale[] = ['it', 'en']

export function LanguageSelect({ className }: { className?: string }) {
  const path = pathWithoutLocale(usePathname())
  const locale = useSiteLocale()
  const copy = uiCopy(locale)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(controlItemClass, className)}
        aria-label={`${locale.toUpperCase()}, ${LOCALE_LABELS[locale]}. ${copy.languageSelect}`}
        title={`${copy.languageLabel}: ${LOCALE_LABELS[locale]}`}
      >
        <AppIcon
          name="globe"
          size={18}
          strokeWidth={1.75}
          className="hidden sm:block"
        />
        <span className="sm:hidden">{locale.toUpperCase()}</span>
        <span className="hidden sm:inline">{LOCALE_LABELS[locale]}</span>
        <TriggerChevron />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" aria-label={copy.languagesAvailable}>
        {LOCALES.map(code => (
          <DropdownMenuLinkItem
            key={code}
            href={aibLocaleHref(path, code)}
            hrefLang={code}
            lang={code}
            aria-current={locale === code ? 'page' : undefined}
          >
            <span
              className="flex size-4 items-center justify-center"
              aria-hidden
            >
              {locale === code ? (
                <CheckIcon size={16} color="currentColor" strokeWidth={2} />
              ) : null}
            </span>
            {LOCALE_LABELS[code]}
          </DropdownMenuLinkItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
