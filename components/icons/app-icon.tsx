import { AltArrowLeftIcon } from '@solar-icons/react/linear/alt-arrow-left'
import { AltArrowRightIcon } from '@solar-icons/react/linear/alt-arrow-right'
import { CameraIcon } from '@solar-icons/react/linear/camera'
import { FlashlightIcon } from '@solar-icons/react/linear/flashlight'
import { FlashlightOnIcon } from '@solar-icons/react/linear/flashlight-on'
import { GalleryIcon } from '@solar-icons/react/linear/gallery'
import { MapPointIcon } from '@solar-icons/react/linear/map-point'
import { SettingsIcon } from '@solar-icons/react/linear/settings'
import { Tuning2Icon } from '@solar-icons/react/linear/tuning-2'
import { MonitorSmartphoneIcon } from '@solar-icons/react/linear/monitor-smartphone'
import { MoonIcon } from '@solar-icons/react/linear/moon'
import { Sun2Icon } from '@solar-icons/react/linear/sun-2'
import { TargetIcon } from '@solar-icons/react/linear/target'
import type { ComponentType, SVGProps } from 'react'
import { cn } from '@/lib/utils'

const ICONS = {
  devices: MonitorSmartphoneIcon,
  sun: Sun2Icon,
  moon: MoonIcon,
  camera: CameraIcon,
  mapPoint: MapPointIcon,
  gallery: GalleryIcon,
  settings: SettingsIcon,
  sliders: Tuning2Icon,
  flash: FlashlightOnIcon,
  flashOff: FlashlightIcon,
  target: TargetIcon,
  previous: AltArrowLeftIcon,
  next: AltArrowRightIcon,
} as const

export type AppIconName = keyof typeof ICONS

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number
  color?: string
  strokeWidth?: number
}

export function AppIcon({
  name,
  size = 18,
  color = 'currentColor',
  strokeWidth = 1.5,
  className,
}: {
  name: AppIconName
  size?: number
  color?: string
  strokeWidth?: number
  className?: string
}) {
  const Icon = ICONS[name] as ComponentType<IconProps>
  return (
    <Icon
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      className={cn('shrink-0', className)}
      aria-hidden
    />
  )
}
