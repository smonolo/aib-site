import type { ComponentProps } from 'react'
import { DEMO_MAP, type MapPoint } from '@/lib/sitac/demo-incident'
import { cn } from '@/lib/utils'

export const linePath = (points: readonly MapPoint[]) => `M${points.join('L')}`

export function MapMark({
  at: [x, y],
  className,
  ...props
}: { at: MapPoint } & ComponentProps<'span'>) {
  return (
    <span
      className={cn('absolute flex -translate-1/2', className)}
      style={{
        left: `${(x / DEMO_MAP.width) * 100}%`,
        top: `${(y / DEMO_MAP.height) * 100}%`,
      }}
      {...props}
    />
  )
}

export function ArrowHead({
  points,
  color,
  className,
}: {
  points: readonly MapPoint[]
  color: string
  className: string
}) {
  const [from, to] = points.slice(-2)
  const degrees =
    (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI + 90
  return (
    <MapMark at={to} className="pointer-events-none">
      <svg
        viewBox="0 0 64 64"
        className={className}
        style={{ rotate: `${degrees.toFixed(1)}deg` }}
      >
        <path d="M32 10L54 50L32 42L10 50Z" fill={color} />
      </svg>
    </MapMark>
  )
}
