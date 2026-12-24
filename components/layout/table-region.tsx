import { focusRingClass } from '@/lib/focus'
import { cn } from '@/lib/utils'

export function TableRegion({
  labelledBy,
  children,
}: {
  labelledBy: string
  children: React.ReactNode
}) {
  return (
    <div
      role="region"
      aria-labelledby={labelledBy}
      tabIndex={0}
      className={cn(
        focusRingClass,
        'overflow-x-auto rounded-aib bg-aib-canvas dark:bg-aib-canvas-inverse'
      )}
    >
      {children}
    </div>
  )
}
