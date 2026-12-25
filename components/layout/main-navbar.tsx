'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AibLogo } from '@/components/brand/aib-logo'
import { AppIcon } from '@/components/icons/app-icon'
import { LanguageSelect } from '@/components/layout/language-select'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { controlItemClass } from '@/lib/control-trigger'
import { focusRingClass, touchTargetClass } from '@/lib/focus'
import { aibLocaleHref, pathWithoutLocale } from '@/lib/locale'
import { products } from '@/lib/site'
import { shellClass } from '@/lib/styles'
import { uiCopy } from '@/lib/ui-copy'
import { useSiteLocale } from '@/lib/use-site-locale'
import { cn } from '@/lib/utils'

const links = [
  { path: products.camera.path, label: 'Camera', icon: 'camera' },
  { path: products.sitac.path, label: 'SITAC', icon: 'map' },
] as const

export function MainNavbar() {
  const pathname = pathWithoutLocale(usePathname())
  const locale = useSiteLocale()
  const copy = uiCopy(locale)

  return (
    <div className={cn(shellClass, 'flex h-13 items-center sm:h-16')}>
      <Link
        href={aibLocaleHref('/', locale)}
        className={cn(
          'inline-flex shrink-0 items-center rounded-aib-sm',
          touchTargetClass,
          focusRingClass,
          'group-data-[nav=overlay]/header:focus-visible:ring-white group-data-[nav=overlay]/header:focus-visible:ring-offset-black'
        )}
        aria-label={copy.homeAriaLabel}
      >
        <AibLogo
          className="text-[1.5rem]"
          wordmarkClassName="hidden sm:inline"
        />
      </Link>

      <span
        aria-hidden
        className="mr-2 ml-5 hidden h-5 w-px bg-current opacity-20 sm:block"
      />
      <nav aria-label={copy.productsNav} className="ml-3 sm:ml-0">
        <ul className="flex">
          {links.map(link => {
            const active =
              pathname === link.path || pathname.startsWith(`${link.path}/`)
            return (
              <li key={link.path}>
                <Link
                  href={aibLocaleHref(link.path, locale)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    controlItemClass,
                    active &&
                      'text-aib-fg group-data-[nav=overlay]/header:text-white dark:text-aib-fg-inverse'
                  )}
                >
                  <AppIcon
                    name={link.icon}
                    size={18}
                    strokeWidth={1.75}
                    className="hidden sm:block"
                  />
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div
        className="-mr-2 ml-auto flex items-center sm:-mr-3"
        role="group"
        aria-label={copy.languageAndTheme}
      >
        <LanguageSelect />
        <ThemeToggle />
      </div>
    </div>
  )
}
