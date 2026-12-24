import { demoStamp } from '@/lib/camera/demo-stamp'

export function StatusBar() {
  return (
    <div className="relative flex h-11 items-center justify-between px-6 pt-1.5 text-[0.75rem] font-semibold tabular-nums">
      <span>{demoStamp.clock}</span>
      <span className="absolute top-2.5 left-1/2 h-5.5 w-18 -translate-x-1/2 rounded-full bg-black dark:ring-1 dark:ring-white/10" />
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 16 11" className="h-2.5" fill="currentColor">
          <rect y="7" width="3" height="4" rx="0.8" />
          <rect x="4.3" y="5" width="3" height="6" rx="0.8" />
          <rect x="8.6" y="2.5" width="3" height="8.5" rx="0.8" />
          <rect x="13" width="3" height="11" rx="0.8" opacity="0.3" />
        </svg>
        <svg viewBox="0 0 25 12" className="h-2.75" fill="none">
          <rect
            x="0.5"
            y="0.5"
            width="21"
            height="11"
            rx="3"
            stroke="currentColor"
            opacity="0.45"
          />
          <rect
            x="2"
            y="2"
            width="13"
            height="8"
            rx="1.7"
            fill="currentColor"
          />
          <path
            d="M23 4v4c.9-.3 1.5-1.1 1.5-2S23.9 4.3 23 4Z"
            fill="currentColor"
            opacity="0.5"
          />
        </svg>
      </span>
    </div>
  )
}
