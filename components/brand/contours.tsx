import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

export function Contours({
  className,
  style,
}: {
  className?: string
  style?: CSSProperties
}) {
  return (
    <div
      aria-hidden
      style={style}
      className={cn(
        'pointer-events-none absolute inset-0 bg-current mask-[url(/brand/contours.svg)] mask-cover mask-center mask-no-repeat',
        className
      )}
    />
  )
}
