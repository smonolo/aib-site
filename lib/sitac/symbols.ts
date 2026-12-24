import { BinocularsIcon } from '@solar-icons/react/linear/binoculars'
import { BusIcon } from '@solar-icons/react/linear/bus'
import { DangerTriangleIcon } from '@solar-icons/react/linear/danger-triangle'
import { FireIcon } from '@solar-icons/react/linear/fire'
import { FlagIcon } from '@solar-icons/react/linear/flag'
import { ForbiddenIcon } from '@solar-icons/react/linear/forbidden'
import { LeafIcon } from '@solar-icons/react/linear/leaf'
import { UsersGroupRoundedIcon } from '@solar-icons/react/linear/users-group-rounded'
import { WaterdropIcon } from '@solar-icons/react/linear/waterdrop'
import { WindIcon } from '@solar-icons/react/linear/wind'

export const tacticalSymbols = {
  hotspot: { color: '#AF2525', Icon: FireIcon },
  active_front: { color: '#E85D04', Icon: DangerTriangleIcon },
  burned_area: { color: '#6B2D2D', Icon: LeafIcon },
  water_point: { color: '#1D6FBF', Icon: WaterdropIcon },
  lookout: { color: '#2A9D8F', Icon: BinocularsIcon },
  command_post: { color: '#264653', Icon: FlagIcon },
  vehicle: { color: '#457B9D', Icon: BusIcon },
  squad: { color: '#2B9348', Icon: UsersGroupRoundedIcon },
  road_closed: { color: '#9B2226', Icon: ForbiddenIcon },
  wind: { color: '#4A5568', Icon: WindIcon },
} as const

export type TacticalSymbolId = keyof typeof tacticalSymbols

export const tacticalSymbolIds = Object.keys(
  tacticalSymbols
) as TacticalSymbolId[]
