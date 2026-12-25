import type { ReactNode } from 'react'
import { Contours } from '@/components/brand/contours'
import { DEMO_MAP } from '@/lib/sitac/demo-incident'
import { tacticalSymbols } from '@/lib/sitac/symbols'
import { cn } from '@/lib/utils'

export const DEMO_ROAD = 'M-20 430C180 400 300 430 420 520S700 690 1220 610'

const LAKE =
  'M60 640C70 590 130 610 170 632S260 660 250 700S150 742 100 722S50 690 60 640Z'
const WOODS =
  'M480 -20C450 90 560 150 540 250S420 380 520 440S760 520 900 480S1080 420 1220 450V-20ZM-20 -20H380C400 80 330 200 220 230S60 250 -20 300Z'
const GRID =
  'M200 0V750M400 0V750M600 0V750M800 0V750M1000 0V750M0 187.5H1200M0 375H1200M0 562.5H1200'

const viewBox = `0 0 ${DEMO_MAP.width} ${DEMO_MAP.height}`

export function TerrainMap({
  alwaysLight = false,
  roadWidth = 8,
}: {
  alwaysLight?: boolean
  roadWidth?: number
}) {
  const themed = (light: string, dark: string) =>
    cn(light, !alwaysLight && dark)

  return (
    <div
      className={cn(
        'absolute inset-0',
        themed('bg-aib-land', 'dark:bg-aib-land-dark')
      )}
    >
      <svg viewBox={viewBox} className="absolute inset-0 size-full" fill="none">
        <path
          d={WOODS}
          className={themed('fill-aib-wood', 'dark:fill-aib-wood-dark')}
        />
        <path
          d={LAKE}
          fill={tacticalSymbols.water_point.color}
          opacity={0.35}
        />
      </svg>
      <Contours
        className={cn(
          'opacity-55',
          themed('text-aib-contour', 'dark:text-aib-contour-dark')
        )}
      />
      <svg
        viewBox={viewBox}
        className="absolute inset-0 size-full"
        fill="none"
        strokeLinecap="round"
      >
        <path
          d={GRID}
          strokeDasharray="3 9"
          className={cn(
            'opacity-60',
            themed('stroke-aib-contour', 'dark:stroke-aib-contour-dark')
          )}
        />
        <path
          d={DEMO_ROAD}
          strokeWidth={roadWidth * 1.625}
          className={themed('stroke-aib-muted', 'dark:stroke-black')}
        />
        <path
          d={DEMO_ROAD}
          strokeWidth={roadWidth}
          className={themed('stroke-white', 'dark:stroke-aib-muted-dark')}
        />
      </svg>
    </div>
  )
}

export function MapCrop({
  x,
  y,
  zoom,
  children,
}: {
  x: number
  y: number
  zoom: number
  children: ReactNode
}) {
  const edge = 50 / zoom
  const center = (percent: number) =>
    Math.min(Math.max(percent, edge), 100 - edge)
  return (
    <div
      className="absolute top-1/2 left-1/2 aspect-8/5 transition-transform duration-500 ease-out motion-reduce:transition-none"
      style={{
        width: `${zoom * 100}%`,
        transform: `translate(-${center((x / DEMO_MAP.width) * 100)}%, -${center((y / DEMO_MAP.height) * 100)}%)`,
      }}
    >
      {children}
    </div>
  )
}
