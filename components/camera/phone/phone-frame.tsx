import type { ReactNode } from 'react'
import { StatusBar } from '@/components/camera/phone/status-bar'
import { cn } from '@/lib/utils'

const SIDE_BUTTONS = [
  'top-[calc(176*var(--pt))] right-full h-8.5 rounded-l-full',
  'top-[calc(236*var(--pt))] right-full h-16 rounded-l-full',
  'top-[calc(316*var(--pt))] right-full h-16 rounded-l-full',
  'top-[calc(268*var(--pt))] left-full h-26 rounded-r-full',
]

export function PhoneFrame({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="@container w-[19rem] max-w-full"
    >
      <div className="relative rounded-[calc(76*var(--pt))] bg-black p-[calc(15*var(--pt))] shadow-[inset_0_0_0_calc(2*var(--pt))_#2f2f31,0_1.5rem_3.5rem_rgb(0_0_0/0.3)] [--pt:calc(100cqw/432)] [--spacing:calc(4*var(--pt))]">
        {SIDE_BUTTONS.map(position => (
          <span
            key={position}
            aria-hidden
            className={cn('absolute w-0.75 bg-[#2f2f31]', position)}
          />
        ))}
        <div className="relative isolate aspect-[402/874] overflow-hidden rounded-[calc(61*var(--pt))] bg-aib-canvas text-aib-fg dark:bg-aib-canvas-inverse dark:text-aib-fg-inverse">
          <StatusBar />
          {children}
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-2 left-1/2 z-3 h-1.25 w-35 -translate-x-1/2 rounded-full bg-current"
          />
        </div>
      </div>
    </div>
  )
}
