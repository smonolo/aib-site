'use client'

import { CheckIcon } from '@solar-icons/react/linear/check'
import { usePathname } from 'next/navigation'
import { LocaleFlag } from '@/components/icons/locale-flag'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { controlItemClass } from '@/lib/control-trigger'
import { aibLocaleHref, pathWithoutLocale, type AibLocale } from '@/lib/locale'
import { uiCopy } from '@/lib/ui-copy'
import { useSiteLocale } from '@/lib/use-site-locale'
import { cn } from '@/lib/utils'

const LOCALE_LABELS: Record<AibLocale, string> = {
  it: 'Italiano',
  en: 'English',
}

const LOCALES: AibLocale[] = ['it', 'en']

export function LanguageSelect({ className }: { className?: string }) {
  const path = pathWithoutLocale(usePathname())
  const locale = useSiteLocale()
  const copy = uiCopy(locale)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(controlItemClass, className)}
        aria-label={`${locale.toUpperCase()}, ${copy.languageLabel}: ${LOCALE_LABELS[locale]}. ${copy.languageSelect}`}
        title={`${copy.languageLabel}: ${LOCALE_LABELS[locale]}`}
      >
        {locale.toUpperCase()}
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
            <LocaleFlag locale={code} />
            {LOCALE_LABELS[code]}
          </DropdownMenuLinkItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
