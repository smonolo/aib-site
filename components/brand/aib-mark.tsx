import { MARK_PATH, MARK_VIEW_BOX } from '@/lib/brand/mark'

export function AibMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox={MARK_VIEW_BOX}
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path fillRule="evenodd" d={MARK_PATH} />
    </svg>
  )
}
