import type { TacticalSymbolId } from '@/lib/sitac/symbols'

export type MapPoint = readonly [x: number, y: number]

type DemoEvent = {
  symbol: TacticalSymbolId
  time: string
  x: number
  y: number
}

export const DEMO_MAP = {
  width: 1200,
  height: 750,
  metersPerUnit: 2,
  bounds: {
    north: 44.2102,
    west: 8.2394,
    latitudeSpan: 0.0135,
    longitudeSpan: 0.0301,
  },
} as const

export const DEMO_POSITION = { x: 598, y: 394 } as const

export function demoCoordinates(x: number, y: number) {
  const { north, west, latitudeSpan, longitudeSpan } = DEMO_MAP.bounds
  const latitude = north - (y / DEMO_MAP.height) * latitudeSpan
  const longitude = west + (x / DEMO_MAP.width) * longitudeSpan
  return `${latitude.toFixed(6)}° N, ${longitude.toFixed(6)}° E`
}

export const demoEvents: readonly DemoEvent[] = [
  { symbol: 'hotspot', time: '14:05', x: 800, y: 285 },
  { symbol: 'wind', time: '14:09', x: 1010, y: 130 },
  { symbol: 'lookout', time: '14:12', x: 262, y: 135 },
  { symbol: 'active_front', time: '14:16', x: 645, y: 405 },
  { symbol: 'command_post', time: '14:24', x: 300, y: 330 },
  { symbol: 'water_point', time: '14:31', x: 165, y: 600 },
  { symbol: 'vehicle', time: '14:38', x: 415, y: 480 },
  { symbol: 'squad', time: '14:46', x: 545, y: 535 },
  { symbol: 'road_closed', time: '14:52', x: 790, y: 598 },
  { symbol: 'burned_area', time: '15:20', x: 890, y: 370 },
]

export const demoBurnedArea: readonly MapPoint[] = [
  [733, 379],
  [750, 268],
  [850, 215],
  [978, 272],
  [1048, 352],
  [1034, 484],
  [928, 526],
  [798, 466],
]

export const demoArrows: readonly {
  symbol: TacticalSymbolId
  points: readonly MapPoint[]
}[] = [
  {
    symbol: 'active_front',
    points: [
      [722, 338],
      [645, 405],
      [565, 440],
    ],
  },
  {
    symbol: 'wind',
    points: [
      [1085, 82],
      [935, 178],
    ],
  },
]
