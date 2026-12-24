'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Suspense } from 'react'
import { AibMark } from '@/components/brand/aib-mark'
import { LanguageSelect } from '@/components/layout/language-select'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { controlItemClass } from '@/lib/control-trigger'
import { focusRingClass, touchTargetClass } from '@/lib/focus'
import { aibLocaleHref } from '@/lib/locale'
import { products } from '@/lib/site'
import { shellClass } from '@/lib/styles'
import { uiCopy } from '@/lib/ui-copy'
import { useSiteLocale } from '@/lib/use-site-locale'
import { cn } from '@/lib/utils'

const links = [
  { path: products.camera.path, label: 'Camera' },
  { path: products.sitac.path, label: 'SITAC' },
]

function MainNavbarInner() {
  const pathname = usePathname()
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
        <AibMark className="h-[24px] w-auto sm:h-7" />
      </Link>

      <nav aria-label={copy.productsNav} className="ml-1 sm:ml-5">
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
                  <span>
                    <span className="hidden sm:inline">AIB </span>
                    {link.label}
                  </span>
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

export function MainNavbar() {
  return (
    <Suspense fallback={<div className="h-13 sm:h-16" aria-hidden />}>
      <MainNavbarInner />
    </Suspense>
  )
}
