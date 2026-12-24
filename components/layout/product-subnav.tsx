'use client'

import Link from 'next/link'
import { focusRingClass, touchTargetClass } from '@/lib/focus'
import { cn } from '@/lib/utils'

export type ProductSubnavItem = {
  href: string
  label: string
  active: boolean
}

export function ProductSubnav({
  items,
  ariaLabel,
}: {
  items: ProductSubnavItem[]
  ariaLabel: string
}) {
  return (
    <nav
      aria-label={ariaLabel}
      className="-mx-3 min-w-0 [scrollbar-width:none] overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden"
    >
      <ul className="flex">
        {items.map(item => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              className={cn(
                'relative inline-flex items-center rounded-aib-sm px-3 text-[0.875rem] font-semibold whitespace-nowrap transition-colors motion-reduce:transition-none',
                touchTargetClass,
                focusRingClass,
                'min-h-13 focus-visible:ring-inset',
                item.active
                  ? 'text-aib-fg after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-aib-brand dark:text-aib-fg-inverse'
                  : 'text-aib-muted hover:text-aib-fg dark:text-aib-muted-dark dark:hover:text-aib-fg-inverse'
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
