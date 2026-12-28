'use client'

import { dialTicks } from '@/lib/brand/drawings'
import { useScrollMotion, type ScrollProgress } from '@/lib/use-scroll-motion'
import { cn } from '@/lib/utils'

const DEMO_HEADING = 312
const DEGREE_WIDTH = 5
const TAPE_SPAN = 300
const TAPE_HEIGHT = 44
const TAPE_WIDTH = TAPE_SPAN * 2 * DEGREE_WIDTH
const CARDINALS: Record<number, string> = {
  0: 'N',
  45: 'NE',
  90: 'E',
  135: 'SE',
  180: 'S',
  225: 'SW',
  270: 'W',
  315: 'NW',
}

const tapeDegrees = Array.from({ length: (TAPE_SPAN * 2) / 5 + 1 }, (_, i) => {
  const degree = Math.ceil((DEMO_HEADING - TAPE_SPAN) / 5) * 5 + i * 5
  return {
    x: (degree - DEMO_HEADING + TAPE_SPAN) * DEGREE_WIDTH,
    heading: (degree + 360) % 360,
  }
})

const tapeTicks = tapeDegrees
  .map(({ x, heading }) => `M${x} 0v${heading % 15 === 0 ? 12 : 6}`)
  .join('')

const tapeBearing = ({ screen }: ScrollProgress) =>
  `translateX(${screen * -30}rem)`

const roseBearing = ({ screen }: ScrollProgress) => `rotate(${screen * -90}deg)`

export function CompassTape({ className }: { className?: string }) {
  const tapeRef = useScrollMotion<SVGSVGElement>(tapeBearing)

  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none relative h-11 overflow-hidden border-t border-current/25 select-none',
        className
      )}
    >
      <svg
        ref={tapeRef}
        width={TAPE_WIDTH}
        height={TAPE_HEIGHT}
        viewBox={`0 0 ${TAPE_WIDTH} ${TAPE_HEIGHT}`}
        className="absolute left-1/2 max-w-none -translate-x-1/2"
      >
        <path d={tapeTicks} stroke="currentColor" strokeOpacity={0.6} />
        {tapeDegrees
          .filter(({ heading }) => heading % 15 === 0)
          .map(({ x, heading }) => (
            <text
              key={x}
              x={x}
              y={30}
              textAnchor="middle"
              fill="currentColor"
              className={cn(
                'font-mono text-[11px]',
                CARDINALS[heading] ? 'font-semibold' : 'opacity-70'
              )}
            >
              {CARDINALS[heading] ?? heading}
            </text>
          ))}
      </svg>
      <span className="absolute top-0 left-1/2 h-4 w-0.75 -translate-x-1/2 bg-aib-brand" />
    </div>
  )
}

const roseMinorTicks = dialTicks(400, 400, 372, 382, 3)
const roseMajorTicks = dialTicks(400, 400, 362, 382, 15)

export function CompassRose({ className }: { className?: string }) {
  const roseRef = useScrollMotion<SVGGElement>(roseBearing)

  return (
    <svg
      aria-hidden
      viewBox="0 0 800 800"
      fill="none"
      stroke="currentColor"
      className={cn(
        'pointer-events-none absolute max-w-none text-aib-placeholder dark:text-aib-track-idle',
        className
      )}
    >
      <circle cx={400} cy={400} r={250} strokeDasharray="2 8" />
      <circle cx={400} cy={400} r={310} strokeDasharray="6 6" />
      <path
        d="M400 60V0M400 740V800M60 400H0M740 400H800"
        strokeDasharray="4 4"
      />
      <g ref={roseRef} className="origin-center">
        <circle cx={400} cy={400} r={382} />
        <path d={roseMinorTicks} />
        <path d={roseMajorTicks} strokeWidth={2} />
        {[0, 90, 180, 270].map(degree => (
          <text
            key={degree}
            x={400}
            y={72}
            textAnchor="middle"
            stroke="none"
            transform={`rotate(${degree} 400 400)`}
            className="fill-aib-muted font-mono text-[20px] font-semibold dark:fill-aib-muted-dark"
          >
            {CARDINALS[degree]}
          </text>
        ))}
        <path
          d="M400 14L391 34H409Z"
          stroke="none"
          className="fill-aib-brand"
        />
      </g>
    </svg>
  )
}
