'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { AppIcon } from '@/components/icons/app-icon'
import { controlItemClass } from '@/lib/control-trigger'
import { focusRingClass, touchTargetClass } from '@/lib/focus'
import { uiCopy } from '@/lib/ui-copy'
import { useSiteLocale } from '@/lib/use-site-locale'
import { cn } from '@/lib/utils'

export type ProductSubnavItem = {
  href: string
  label: string
  active: boolean
}

export function ProductSubnav({
  items,
  ariaLabel,
  action,
}: {
  items: ProductSubnavItem[]
  ariaLabel: string
  action: { href: string; label: string }
}) {
  const { opensInNewTab } = uiCopy(useSiteLocale())
  const tabsRef = useRef<HTMLDivElement>(null)
  const activeHref = items.find(item => item.active)?.href

  useEffect(() => {
    const tabs = tabsRef.current
    const tab = tabs?.querySelector('[aria-current]')
    if (!tabs || !tab) return
    const tabsBox = tabs.getBoundingClientRect()
    const tabBox = tab.getBoundingClientRect()
    if (tabBox.right > tabsBox.right) {
      tabs.scrollLeft += tabBox.right - tabsBox.right
    } else if (tabBox.left < tabsBox.left) {
      tabs.scrollLeft += tabBox.left - tabsBox.left
    }
  }, [activeHref])

  return (
    <nav
      aria-label={ariaLabel}
      className="flex items-center justify-between gap-6"
    >
      <div
        ref={tabsRef}
        className="-mx-3 min-w-0 [scrollbar-width:none] overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex">
          {items.map(item => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={item.active ? 'page' : undefined}
                className={cn(
                  'relative inline-flex items-center rounded-aib-sm px-3 text-[0.875rem] font-semibold whitespace-nowrap transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:transition-transform after:duration-200 motion-reduce:transition-none motion-reduce:after:transition-none',
                  touchTargetClass,
                  focusRingClass,
                  'min-h-13 focus-visible:ring-inset',
                  item.active
                    ? 'text-aib-fg after:bg-aib-fg dark:text-aib-fg-inverse dark:after:bg-aib-fg-inverse'
                    : 'text-aib-muted after:scale-x-0 after:bg-aib-border-strong hover:text-aib-fg hover:after:scale-x-100 dark:text-aib-muted-dark dark:after:bg-aib-border-strong-dark dark:hover:text-aib-fg-inverse'
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <a
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${action.label} (${opensInNewTab})`}
        className={cn(
          controlItemClass,
          'hidden text-aib-fg md:-mr-3 md:inline-flex md:text-[0.875rem] dark:text-aib-fg-inverse'
        )}
      >
        {action.label}
        <AppIcon name="external" size={16} strokeWidth={2} />
      </a>
    </nav>
  )
}
