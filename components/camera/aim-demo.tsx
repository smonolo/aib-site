'use client'

import { useRef, useState, type PointerEvent } from 'react'
import { Contours } from '@/components/brand/contours'
import { dialTicks } from '@/lib/brand/drawings'
import { focusRingSurfaceClass } from '@/lib/focus'
import type { AibLocale } from '@/lib/locale'
import { aibCopy } from '@/lib/camera/copy'
import {
  DEMO_MAP,
  DEMO_POSITION,
  demoCoordinates,
} from '@/lib/sitac/demo-incident'
import { wideMediaClass } from '@/lib/styles'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

const MIN_DISTANCE = 100
const MAX_DISTANCE = 700
const DISTANCE_STEP = 10
const COMPASS_POINTS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
const ringTicks = dialTicks(50, 50, 44, 48, 10)

const percent = (value: number, total: number) => `${(value / total) * 100}%`

export function AimDemo({ locale }: { locale: AibLocale }) {
  const copy = aibCopy(locale).home.aim
  const { note } = uiCopy(locale).demo
  const [heading, setHeading] = useState(312)
  const [distance, setDistance] = useState(560)
  const dragging = useRef(false)

  const angle = (heading * Math.PI) / 180
  const units = distance / DEMO_MAP.metersPerUnit
  const target = {
    x: DEMO_POSITION.x + units * Math.sin(angle),
    y: DEMO_POSITION.y - units * Math.cos(angle),
  }
  const direction = `${heading}° ${COMPASS_POINTS[Math.round(heading / 45) % 8]}`

  const aimAt = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const dx =
      ((event.clientX - box.left) / box.width) * DEMO_MAP.width -
      DEMO_POSITION.x
    const dy =
      ((event.clientY - box.top) / box.height) * DEMO_MAP.height -
      DEMO_POSITION.y
    const meters = Math.hypot(dx, dy) * DEMO_MAP.metersPerUnit
    const degrees = Math.round((Math.atan2(dx, -dy) * 180) / Math.PI)
    setHeading((degrees + 360) % 360)
    setDistance(
      Math.min(
        Math.max(
          Math.round(meters / DISTANCE_STEP) * DISTANCE_STEP,
          MIN_DISTANCE
        ),
        MAX_DISTANCE
      )
    )
  }

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    const onPin = (event.target as Element).closest('[data-aim-pin]')
    if (event.pointerType !== 'mouse' && !onPin) return
    dragging.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    aimAt(event)
  }

  const sliders = [
    {
      label: copy.heading,
      value: heading,
      text: direction,
      min: 0,
      max: 359,
      step: 1,
      onChange: setHeading,
    },
    {
      label: copy.distance,
      value: distance,
      text: `${distance} m`,
      min: MIN_DISTANCE,
      max: MAX_DISTANCE,
      step: DISTANCE_STEP,
      onChange: setDistance,
    },
  ]

  return (
    <figure className={wideMediaClass}>
      <div className="overflow-hidden rounded-aib border border-aib-border-strong bg-aib-surface dark:border-aib-border-dark dark:bg-aib-surface-dark">
        <div className="relative aspect-square overflow-hidden sm:aspect-8/5">
          <div
            aria-hidden
            onPointerDown={startDrag}
            onPointerMove={event => {
              if (dragging.current) aimAt(event)
            }}
            onPointerUp={() => {
              dragging.current = false
            }}
            onPointerCancel={() => {
              dragging.current = false
            }}
            className="absolute top-0 left-[-30%] h-full w-[160%] cursor-crosshair select-none sm:left-0 sm:w-full"
          >
            <Contours className="text-aib-border-strong dark:text-aib-track-active" />
            <svg
              viewBox={`0 0 ${DEMO_MAP.width} ${DEMO_MAP.height}`}
              className="absolute inset-0 size-full stroke-current"
              fill="none"
            >
              <circle
                cx={DEMO_POSITION.x}
                cy={DEMO_POSITION.y}
                r={units}
                strokeDasharray="2 6"
                vectorEffect="non-scaling-stroke"
                opacity={0.4}
              />
              <path
                d={`M${DEMO_POSITION.x} ${DEMO_POSITION.y}L${target.x} ${target.y}`}
                strokeWidth={1.5}
                strokeDasharray="4 5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <span
              className="absolute size-28 -translate-1/2 sm:size-40"
              style={{
                left: percent(DEMO_POSITION.x, DEMO_MAP.width),
                top: percent(DEMO_POSITION.y, DEMO_MAP.height),
              }}
            >
              <svg
                viewBox="0 0 100 100"
                className="size-full"
                fill="none"
                stroke="currentColor"
                strokeWidth={0.75}
              >
                <circle cx={50} cy={50} r={48} />
                <path d={ringTicks} opacity={0.5} />
                <text
                  x={50}
                  y={15}
                  textAnchor="middle"
                  stroke="none"
                  className="fill-current font-mono text-[8px] font-semibold"
                >
                  N
                </text>
                <circle
                  cx={50}
                  cy={50}
                  r={3}
                  className="fill-current stroke-none"
                />
              </svg>
            </span>
            <span
              data-aim-pin
              className="absolute flex size-14 -translate-1/2 cursor-grab touch-none items-center justify-center active:cursor-grabbing"
              style={{
                left: percent(target.x, DEMO_MAP.width),
                top: percent(target.y, DEMO_MAP.height),
              }}
            >
              <svg
                viewBox="0 0 40 40"
                className="size-10 stroke-aib-brand stroke-2"
                fill="none"
              >
                <circle
                  cx={20}
                  cy={20}
                  r={11}
                  className="fill-aib-surface dark:fill-aib-surface-dark"
                />
                <path d="M20 2v12M20 26v12M2 20h12M26 20h12" />
              </svg>
            </span>
          </div>
        </div>
        <div className="grid border-t border-aib-border-strong sm:grid-cols-[1fr_1fr_1.2fr] dark:border-aib-border-dark">
          {sliders.map(({ label, text, onChange, ...range }) => (
            <label
              key={label}
              className="block border-b border-aib-border-strong px-5 pt-4 pb-2 text-[0.8125rem] text-aib-muted sm:border-r sm:border-b-0 dark:border-aib-border-dark dark:text-aib-muted-dark"
            >
              <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                {label}
                <span className="font-mono text-[1rem] font-medium text-aib-fg tabular-nums dark:text-aib-fg-inverse">
                  {text}
                </span>
              </span>
              <input
                type="range"
                {...range}
                aria-label={label}
                aria-valuetext={text}
                onChange={event => onChange(event.target.valueAsNumber)}
                className={cn(
                  focusRingSurfaceClass,
                  'h-11 w-full rounded-aib-sm accent-aib-fg dark:accent-aib-fg-inverse'
                )}
              />
            </label>
          ))}
          <div className="px-5 py-4 text-[0.8125rem] text-aib-muted dark:text-aib-muted-dark">
            {copy.estimate}
            <output className="mt-2 block font-mono text-[1rem] font-medium text-aib-fg tabular-nums dark:text-aib-fg-inverse">
              {demoCoordinates(target.x, target.y)}
            </output>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-[0.8125rem] text-aib-muted xl:px-22 dark:text-aib-muted-dark">
        {copy.hint} {note}
      </figcaption>
    </figure>
  )
}
