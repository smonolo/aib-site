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
import { ClockCircleIcon } from '@solar-icons/react/linear/clock-circle'
import { LinkIcon } from '@solar-icons/react/linear/link'
import { LockIcon } from '@solar-icons/react/linear/lock'
import { HistoryIcon } from '@solar-icons/react/linear/history'
import { ExportIcon } from '@solar-icons/react/linear/export'
import { CloudCrossIcon } from '@solar-icons/react/linear/cloud-cross'
import { PlayIcon } from '@solar-icons/react/linear/play'
import { PauseIcon } from '@solar-icons/react/linear/pause'
import { AltArrowDownIcon } from '@solar-icons/react/linear/alt-arrow-down'
import { ArrowRightUpIcon } from '@solar-icons/react/linear/arrow-right-up'
import { DownloadMinimalisticIcon } from '@solar-icons/react/linear/download-minimalistic'
import { GlobalIcon } from '@solar-icons/react/linear/global'
import { MapIcon } from '@solar-icons/react/linear/map'
import { CloseIcon } from '@solar-icons/react/linear/close'
import { InfoCircleIcon } from '@solar-icons/react/linear/info-circle'
import { CheckCircleIcon } from '@solar-icons/react/linear/check-circle'
import { CopyIcon } from '@solar-icons/react/linear/copy'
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
  clock: ClockCircleIcon,
  link: LinkIcon,
  lock: LockIcon,
  history: HistoryIcon,
  export: ExportIcon,
  offline: CloudCrossIcon,
  play: PlayIcon,
  pause: PauseIcon,
  expand: AltArrowDownIcon,
  external: ArrowRightUpIcon,
  download: DownloadMinimalisticIcon,
  globe: GlobalIcon,
  map: MapIcon,
  close: CloseIcon,
  info: InfoCircleIcon,
  success: CheckCircleIcon,
  copy: CopyIcon,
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
