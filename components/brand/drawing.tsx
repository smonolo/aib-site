import { Arrival } from '@/components/brand/arrival'
import { Contours } from '@/components/brand/contours'
import {
  drawings,
  drawingIds,
  DRAWING_VIEW_BOX,
  type DrawingId,
  type Stroke,
  type Tone,
} from '@/lib/brand/drawings'
import { cn } from '@/lib/utils'

const TONES: Record<Tone, string> = {
  ink: 'stroke-current',
  faint: 'stroke-current opacity-35',
  paper: 'fill-aib-surface stroke-current dark:fill-aib-surface-dark',
  solid: 'fill-current',
  red: 'stroke-aib-brand stroke-2',
  redSolid: 'fill-aib-brand',
}

export function Drawing({
  drawing,
  className,
}: {
  drawing: DrawingId
  className?: string
}) {
  const strokes: Stroke[] = drawings[drawing]
  return (
    <svg
      aria-hidden
      viewBox={DRAWING_VIEW_BOX}
      fill="none"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        'text-aib-fg transition-[clip-path] duration-1000 ease-out [clip-path:inset(0)] group-data-pending/arrival:[clip-path:inset(0_100%_0_0)] motion-reduce:transition-none dark:text-aib-fg-inverse',
        className
      )}
    >
      {strokes.map(({ d, tone, dashed, move }) => (
        <path
          key={`${tone}-${d}`}
          d={d}
          strokeDasharray={dashed ? '4 5' : undefined}
          style={move ? { ['--move' as string]: move } : undefined}
          className={cn(
            TONES[tone],
            move &&
              'transition-transform duration-500 ease-out group-hover:transform-(--move) group-data-pending/arrival:transform-(--move) motion-reduce:transition-none',
            move &&
              (drawing === 'compass'
                ? 'origin-[160px_80px]'
                : drawing === 'clinometer'
                  ? 'origin-[160px_44px]'
                  : 'origin-center transform-fill')
          )}
        />
      ))}
    </svg>
  )
}

export function SurveyPlate({ drawing }: { drawing: DrawingId }) {
  const column = drawingIds.indexOf(drawing)
  return (
    <Arrival className="relative isolate overflow-hidden px-4 pt-6 pb-4">
      <Contours
        className="-z-1 mask-[linear-gradient(to_bottom,black_45%,transparent),url(/brand/contours.svg)] mask-intersect mask-size-[100%_100%,60rem] text-aib-border-strong dark:text-aib-surface-muted-dark"
        style={{
          maskPosition: `0 0, ${(column * 37) % 100}% ${(column * 61) % 100}%`,
        }}
      />
      <Drawing drawing={drawing} className="mx-auto w-full max-w-80" />
    </Arrival>
  )
}
