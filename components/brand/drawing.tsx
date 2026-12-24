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
      className={cn('text-aib-fg dark:text-aib-fg-inverse', className)}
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
              'transition-transform duration-500 ease-out group-hover:transform-(--move) motion-reduce:transition-none',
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
    <div className="relative isolate overflow-hidden border-b border-aib-border-strong px-4 py-6 dark:border-aib-border-dark">
      <Contours
        className="-z-1 mask-size-[60rem] text-aib-border-strong dark:text-aib-surface-muted-dark"
        style={{
          maskPosition: `${(column * 37) % 100}% ${(column * 61) % 100}%`,
        }}
      />
      <Drawing drawing={drawing} className="mx-auto w-full max-w-80" />
    </div>
  )
}
