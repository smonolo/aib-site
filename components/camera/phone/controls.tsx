import type { ReactNode } from 'react'
import { AppIcon, type AppIconName } from '@/components/icons/app-icon'
import { focusRingClass } from '@/lib/focus'
import { cn } from '@/lib/utils'

export const pressableClass = cn(
  focusRingClass,
  'relative cursor-pointer touch-manipulation transition-opacity after:absolute hover:opacity-70 motion-reduce:transition-none'
)

export const chromeClass =
  'flex size-10 items-center justify-center rounded-full bg-aib-surface-muted text-[calc(13*var(--pt))] font-semibold tabular-nums dark:bg-aib-surface-muted-dark'

export const chromeButtonClass = cn(
  chromeClass,
  pressableClass,
  'after:inset-[-0.5625rem]'
)

export function PhoneIcon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name: AppIconName
  className?: string
  strokeWidth?: number
}) {
  return (
    <AppIcon
      name={name}
      strokeWidth={strokeWidth}
      className={cn('size-5', className)}
    />
  )
}

export function InertControls() {
  return (
    <div aria-hidden className="flex gap-2">
      <span className={chromeClass}>
        <PhoneIcon name="target" />
      </span>
      <span className={chromeClass}>
        <PhoneIcon name="sliders" />
      </span>
    </div>
  )
}

export function ScreenHeader({
  title,
  children,
}: {
  title: string
  children?: ReactNode
}) {
  return (
    <div className="flex h-11 items-center justify-between">
      <p className="text-[calc(28*var(--pt))] leading-none font-bold tracking-[-0.015em]">
        {title}
      </p>
      {children}
    </div>
  )
}

export const screenClass = 'absolute inset-0 flex flex-col px-5 pt-19.5'
