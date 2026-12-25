import {
  MARK_PEAK,
  MARK_POINTS,
  MARK_VIEW_BOX,
  type MarkVariant,
} from '@/lib/brand/mark'

export function AibMark({
  variant = 'brand',
  className,
}: {
  variant?: MarkVariant
  className?: string
}) {
  return (
    <svg
      viewBox={MARK_VIEW_BOX}
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d={MARK_PEAK} />
      <path fillRule="evenodd" d={MARK_POINTS[variant]} />
    </svg>
  )
}
