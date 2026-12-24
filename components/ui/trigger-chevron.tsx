import { AppIcon } from '@/components/icons/app-icon'

export function TriggerChevron() {
  return (
    <AppIcon
      name="expand"
      size={14}
      strokeWidth={2}
      className="transition-transform duration-200 group-data-popup-open/trigger:rotate-180 motion-reduce:transition-none"
    />
  )
}
