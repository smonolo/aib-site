import { focusRingClass, touchTargetClass } from '@/lib/focus'

export const controlItemClass = [
  touchTargetClass,
  focusRingClass,
  'group/trigger inline-flex cursor-pointer items-center gap-1 sm:gap-1.5 rounded-aib-sm px-[6px] text-[min(0.8125rem,4.2vw)] font-semibold transition-colors justify-center sm:px-3 sm:text-[0.9375rem] data-popup-open:text-aib-fg dark:data-popup-open:text-aib-fg-inverse group-data-[nav=overlay]/header:data-popup-open:text-white',
  'text-aib-muted hover:text-aib-fg dark:text-aib-muted-dark dark:hover:text-aib-fg-inverse',
  'group-data-[nav=overlay]/header:text-white/85 dark:group-data-[nav=overlay]/header:text-white/85 group-data-[nav=overlay]/header:hover:text-white',
  'group-data-[nav=overlay]/header:focus-visible:ring-white group-data-[nav=overlay]/header:focus-visible:ring-offset-black',
  'motion-reduce:transition-none',
].join(' ')
