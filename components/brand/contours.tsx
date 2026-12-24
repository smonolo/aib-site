import { cn } from '@/lib/utils'

export function Contours({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 bg-current mask-[url(/brand/contours.svg)] mask-cover mask-center mask-no-repeat',
        className
      )}
    />
  )
}
