import { AibMark } from '@/components/brand/aib-mark'
import { cn } from '@/lib/utils'

export function AibLogo({
  className,
  wordmarkClassName,
}: {
  className?: string
  wordmarkClassName?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-[0.36em] leading-none tracking-[-0.04em]',
        className
      )}
    >
      <AibMark className="h-[1.05em] w-auto shrink-0" />
      <span className={wordmarkClassName}>
        Open<span className="font-bold">AIB</span>
      </span>
    </span>
  )
}
