'use client'

import { useRef, type PointerEvent, type ReactNode } from 'react'
import { DEMO_MAP, demoCoordinates } from '@/lib/sitac/demo-incident'

const COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F']
const ROWS = ['1', '2', '3', '4']

const edgeLabelClass =
  'pointer-events-none absolute font-mono text-[0.6875rem] leading-none font-medium text-aib-muted dark:text-aib-muted-dark'

function position(event: PointerEvent<HTMLDivElement>) {
  const box = event.currentTarget.getBoundingClientRect()
  return {
    x: (event.clientX - box.left) / box.width,
    y: (event.clientY - box.top) / box.height,
  }
}

export function MapSheet({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  const crosshair = useRef<HTMLDivElement>(null)
  const readout = useRef<HTMLSpanElement>(null)

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return
    if (!crosshair.current || !readout.current) return
    const { x, y } = position(event)
    crosshair.current.style.setProperty('--x', `${x * 100}%`)
    crosshair.current.style.setProperty('--y', `${y * 100}%`)
    crosshair.current.style.opacity = '1'
    readout.current.textContent = demoCoordinates(
      x * DEMO_MAP.width,
      y * DEMO_MAP.height
    )
  }

  const hide = () => {
    if (crosshair.current) crosshair.current.style.opacity = '0'
  }

  return (
    <div
      role="img"
      aria-label={label}
      onPointerMove={follow}
      onPointerLeave={hide}
      className="relative aspect-8/5 overflow-hidden bg-aib-land dark:bg-aib-land-dark"
    >
      {children}
      <div className="pointer-events-none absolute inset-0 hidden sm:block">
        {COLUMNS.map((column, index) => (
          <span
            key={column}
            className={`${edgeLabelClass} top-2 -translate-x-1/2`}
            style={{ left: `${((index + 0.5) / COLUMNS.length) * 100}%` }}
          >
            {column}
          </span>
        ))}
        {ROWS.map((row, index) => (
          <span
            key={row}
            className={`${edgeLabelClass} left-2 -translate-y-1/2`}
            style={{ top: `${((index + 0.5) / ROWS.length) * 100}%` }}
          >
            {row}
          </span>
        ))}
      </div>
      <div
        ref={crosshair}
        className="pointer-events-none absolute inset-0 text-aib-fg opacity-0 transition-opacity duration-200 motion-reduce:transition-none dark:text-aib-fg-inverse"
      >
        <span className="absolute inset-y-0 left-(--x) border-l border-dashed border-current/60" />
        <span className="absolute inset-x-0 top-(--y) border-t border-dashed border-current/60" />
        <span
          ref={readout}
          className="absolute right-3 bottom-3 rounded-md bg-aib-surface px-2.5 py-1.5 font-mono text-[0.75rem] font-medium tabular-nums dark:bg-aib-surface-dark"
        />
      </div>
    </div>
  )
}
