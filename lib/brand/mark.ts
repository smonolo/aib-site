export type MarkVariant = 'brand' | 'camera' | 'sitac'

export const MARK_VIEW_BOX = '6 8 84 78'

export const MARK_PEAK = 'M48 8L90 86H73L48 39L23 86H6Z'

export const MARK_POINTS: Record<MarkVariant, string> = {
  brand: 'M37.5 75.5a10.5 10.5 0 1 0 21 0a10.5 10.5 0 1 0 -21 0Z',
  camera:
    'M37.5 75.5a10.5 10.5 0 1 0 21 0a10.5 10.5 0 1 0 -21 0ZM43 75.5a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z',
  sitac: 'M48 62L60 74L48 86L36 74Z',
}
