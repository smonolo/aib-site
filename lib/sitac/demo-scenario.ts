import type { SitacCopy } from '@/lib/sitac/copy'
import type { TacticalSymbolId } from '@/lib/sitac/symbols'

export type ScenarioPoint = readonly [x: number, y: number]

type ScenarioDrawing = {
  kind: 'shape' | 'arrow'
  symbol?: TacticalSymbolId
  points: readonly ScenarioPoint[]
  badge: ScenarioPoint
}

export const scenarioAreas: readonly ScenarioDrawing[] = [
  {
    kind: 'shape',
    symbol: 'burned_area',
    points: [
      [500, 402],
      [585, 378],
      [690, 398],
      [712, 470],
      [630, 528],
      [525, 500],
    ],
    badge: [607, 446],
  },
  {
    kind: 'shape',
    points: [
      [1005, 425],
      [1125, 405],
      [1160, 515],
      [1020, 540],
    ],
    badge: [1048, 455],
  },
]

export const scenarioArrows: readonly ScenarioDrawing[] = [
  {
    kind: 'arrow',
    symbol: 'wind',
    points: [
      [255, 385],
      [400, 425],
    ],
    badge: [327, 405],
  },
  {
    kind: 'arrow',
    symbol: 'active_front',
    points: [
      [722, 425],
      [790, 402],
      [862, 418],
    ],
    badge: [790, 402],
  },
  {
    kind: 'arrow',
    symbol: 'active_front',
    points: [
      [575, 526],
      [545, 580],
    ],
    badge: [560, 553],
  },
  {
    kind: 'arrow',
    points: [
      [1000, 500],
      [890, 535],
      [775, 505],
    ],
    badge: [890, 535],
  },
]

export const scenarioSymbols: readonly {
  symbol: TacticalSymbolId
  at: ScenarioPoint
}[] = [
  { symbol: 'hotspot', at: [505, 662] },
  { symbol: 'road_closed', at: [672, 629] },
  { symbol: 'squad', at: [735, 535] },
  { symbol: 'squad', at: [595, 672] },
  { symbol: 'vehicle', at: [810, 641] },
  { symbol: 'vehicle', at: [440, 535] },
  { symbol: 'water_point', at: [232, 640] },
  { symbol: 'command_post', at: [1085, 590] },
  { symbol: 'lookout', at: [1005, 590] },
]

export const scenarioLabels: readonly {
  id: keyof SitacCopy['scenario']['labels']
  at: ScenarioPoint
  onPhones?: boolean
}[] = [
  { id: 'eastSector', at: [925, 400] },
  { id: 'southSector', at: [380, 590] },
  { id: 'secondSquad', at: [664, 672], onPhones: true },
  { id: 'stagingArea', at: [1105, 465] },
]
