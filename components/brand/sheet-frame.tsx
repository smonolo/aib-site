import { cn } from '@/lib/utils'

function CrossMark({ className }: { className: string }) {
  return (
    <span
      className={cn(
        'absolute top-0 size-3.5 -translate-y-1/2 text-aib-brand before:absolute before:inset-x-0 before:top-1/2 before:h-px before:-translate-y-1/2 before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-px after:-translate-x-1/2 after:bg-current',
        className
      )}
    />
  )
}

export function SheetFrame() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-1/2 -z-1 hidden w-6xl -translate-x-1/2 border-x border-dashed border-aib-border-strong xl:block dark:border-aib-border-dark"
    >
      <CrossMark className="left-0 -translate-x-1/2" />
      <CrossMark className="right-0 translate-x-1/2" />
    </div>
  )
}
