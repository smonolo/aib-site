'use client'

import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import { type VariantProps } from 'class-variance-authority'
import { AppIcon } from '@/components/icons/app-icon'
import { buttonVariants } from '@/components/ui/button'
import { uiCopy } from '@/lib/ui-copy'
import { useSiteLocale } from '@/lib/use-site-locale'
import { cn } from '@/lib/utils'

type Props = Omit<ComponentProps<typeof Link>, 'href'> &
  VariantProps<typeof buttonVariants> & {
    href: string
    external?: boolean
    download?: string | boolean
  }

const iconMotionClass =
  'transition-transform duration-200 motion-reduce:transition-none'

function labelFromChildren(children: ReactNode): string | null {
  if (typeof children === 'string') return children
  if (typeof children === 'number') return String(children)
  return null
}

export function ButtonLink({
  className,
  variant = 'default',
  size = 'sm',
  external,
  href,
  download,
  children,
  ...props
}: Props) {
  const locale = useSiteLocale()
  const opensInNewTab = uiCopy(locale).opensInNewTab
  const classes = cn(buttonVariants({ variant, size }), className)
  const asAnchor =
    Boolean(download) ||
    external ||
    href.startsWith('http') ||
    href.startsWith('mailto:')

  if (asAnchor) {
    const opensExternal = Boolean(external || href.startsWith('http'))
    const textLabel = labelFromChildren(children)
    const ariaLabel =
      props['aria-label'] ??
      (opensExternal && textLabel
        ? `${textLabel} (${opensInNewTab})`
        : undefined)

    return (
      <a
        href={href}
        className={classes}
        download={download || undefined}
        {...(opensExternal
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
        {...(props as ComponentProps<'a'>)}
        aria-label={ariaLabel}
      >
        {children}
        {download ? (
          <AppIcon
            name="download"
            size={18}
            strokeWidth={1.75}
            className={cn(
              iconMotionClass,
              'group-hover/button:translate-y-0.5'
            )}
          />
        ) : opensExternal ? (
          <AppIcon
            name="external"
            size={16}
            strokeWidth={2}
            className={cn(
              iconMotionClass,
              'group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5'
            )}
          />
        ) : null}
      </a>
    )
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  )
}
