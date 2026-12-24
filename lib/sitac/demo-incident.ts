import type { TacticalSymbolId } from '@/lib/sitac/symbols'

type DemoEvent = {
  symbol: TacticalSymbolId
  time: string
  x: number
  y: number
}

export const DEMO_MAP = { width: 1200, height: 750 } as const

export const demoEvents: readonly DemoEvent[] = [
  { symbol: 'hotspot', time: '14:05', x: 800, y: 285 },
  { symbol: 'wind', time: '14:09', x: 1010, y: 130 },
  { symbol: 'active_front', time: '14:16', x: 645, y: 405 },
  { symbol: 'command_post', time: '14:24', x: 300, y: 330 },
  { symbol: 'water_point', time: '14:31', x: 165, y: 600 },
  { symbol: 'vehicle', time: '14:38', x: 415, y: 480 },
  { symbol: 'squad', time: '14:46', x: 545, y: 535 },
  { symbol: 'road_closed', time: '14:52', x: 790, y: 598 },
  { symbol: 'burned_area', time: '15:20', x: 890, y: 370 },
]
