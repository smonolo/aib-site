'use client'

import { useScrollMotion, type ScrollProgress } from '@/lib/use-scroll-motion'
import { cn } from '@/lib/utils'

const markPosition = ({ page }: ScrollProgress) =>
  `translateX(calc(${page} * (100% - 3px)))`

export function Ruler({ className }: { className?: string }) {
  const markRef = useScrollMotion<HTMLSpanElement>(markPosition)

  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-x-0 bottom-0 h-2 overflow-hidden border-b border-current text-aib-border-strong dark:text-aib-track-active',
        className
      )}
    >
      <span className="absolute inset-x-0 bottom-0 h-1 bg-[repeating-linear-gradient(to_right,currentColor_0_1px,transparent_1px_0.5rem)]" />
      <span className="absolute inset-0 bg-[repeating-linear-gradient(to_right,currentColor_0_1px,transparent_1px_2.5rem)]" />
      <span ref={markRef} className="absolute inset-0 motion-reduce:hidden">
        <span className="absolute inset-y-0 left-0 w-0.75 bg-aib-brand" />
      </span>
    </div>
  )
}
