import { demoStamp } from '@/lib/camera/demo-stamp'

export function StatusBar() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 z-2 h-15.5 font-semibold"
    >
      <span className="absolute top-5 left-13 text-[calc(17*var(--pt))] leading-[calc(22*var(--pt))] tracking-[-0.02em] tabular-nums">
        {demoStamp.clock}
      </span>
      <span className="absolute top-3.5 left-1/2 h-9.25 w-31.25 -translate-x-1/2 rounded-full bg-black" />
      <span className="absolute top-6 right-8.5 flex h-3.25 items-center gap-1.75">
        <svg viewBox="0 0 19 12" className="h-3 w-4.75" fill="currentColor">
          <rect y="7.6" width="3.3" height="4.4" rx="1" />
          <rect x="5.2" y="5.2" width="3.3" height="6.8" rx="1" />
          <rect x="10.4" y="2.7" width="3.3" height="9.3" rx="1" />
          <rect x="15.6" width="3.3" height="12" rx="1" opacity="0.3" />
        </svg>
        <svg
          viewBox="0 0 17 12"
          className="h-3 w-4.25"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M1.2 4.2a10.4 10.4 0 0 1 14.6 0M3.9 7.1a6.5 6.5 0 0 1 9.2 0" />
          <circle
            cx="8.5"
            cy="10.2"
            r="0.9"
            fill="currentColor"
            stroke="none"
          />
          <circle cx="8.5" cy="10.2" r="0.5" />
        </svg>
        <svg viewBox="0 0 27 13" className="h-3.25 w-6.75" fill="none">
          <rect
            x="0.5"
            y="0.5"
            width="23"
            height="12"
            rx="3.8"
            stroke="currentColor"
            opacity="0.4"
          />
          <rect
            x="2"
            y="2"
            width="14"
            height="9"
            rx="2.4"
            fill="currentColor"
          />
          <path
            d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z"
            fill="currentColor"
            opacity="0.5"
          />
        </svg>
      </span>
    </div>
  )
}
