import { Arrival } from '@/components/brand/arrival'
import {
  PROFILE_GROUND,
  PROFILE_RIDGE,
  PROFILE_SUMMIT,
  PROFILE_VIEW_BOX,
} from '@/lib/brand/profile'

export function Ridge() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-full -mb-px"
    >
      <Arrival className="relative h-10 sm:h-20">
        <svg
          viewBox={PROFILE_VIEW_BOX}
          preserveAspectRatio="none"
          className="size-full fill-aib-canvas-inverse"
        >
          <path d={PROFILE_GROUND} />
          <path
            d={PROFILE_RIDGE}
            vectorEffect="non-scaling-stroke"
            className="fill-none stroke-aib-border-strong-dark transition-[clip-path] duration-1000 ease-out [clip-path:inset(-1px)] group-data-pending/arrival:[clip-path:inset(-1px_100%_-1px_-1px)] motion-reduce:transition-none"
          />
        </svg>
        <svg
          viewBox="0 0 16 16"
          className="absolute bottom-full mb-1.5 size-4 -translate-x-1/2 fill-none stroke-aib-brand stroke-[1.5] transition duration-500 ease-out group-data-pending/arrival:-translate-y-4 group-data-pending/arrival:opacity-0 motion-reduce:transition-none"
          style={{ left: `${PROFILE_SUMMIT * 100}%` }}
        >
          <path d="M8 2L14.5 13.5H1.5Z" strokeLinejoin="round" />
          <circle
            cx={8}
            cy={9.5}
            r={1.25}
            className="fill-aib-brand stroke-none"
          />
        </svg>
      </Arrival>
    </div>
  )
}
