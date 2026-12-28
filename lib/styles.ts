export const shellClass =
  'mx-auto w-full max-w-5xl px-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))]'

export const sectionClass = 'relative isolate py-18 sm:py-28'

export const raisedSectionClass = `${sectionClass} before:absolute before:inset-y-0 before:left-1/2 before:-z-1 before:w-screen before:-translate-x-1/2 before:bg-aib-surface dark:before:bg-aib-surface-dark`

export const cellGridClass =
  'grid border-t border-l border-aib-border-strong xl:-mx-22 dark:border-aib-border-dark'

export const cellClass =
  'border-r border-b border-aib-border-strong dark:border-aib-border-dark'

export const plateGridClass =
  'grid gap-5 border-aib-border-strong md:gap-0 md:border-t md:border-l xl:-mx-22 dark:border-aib-border-dark'

export const plateCellClass =
  'group border border-aib-border-strong md:border-t-0 md:border-l-0 dark:border-aib-border-dark'

export const wideMediaClass = 'xl:-mx-22'

export const closingSectionClass = 'pb-32 sm:pb-52'

export const sectionTitleClass =
  'text-[clamp(1.875rem,4.5vw,2.75rem)] leading-[1.08] font-bold tracking-[-0.035em] text-balance text-aib-fg dark:text-aib-fg-inverse'

export const pageTitleClass =
  'text-[clamp(2.375rem,6vw,3.5rem)] leading-[1.04] font-bold tracking-[-0.04em] text-balance text-aib-fg dark:text-aib-fg-inverse'

export const pageLeadClass =
  'text-[1rem] leading-normal text-aib-muted sm:text-[1.125rem] dark:text-aib-muted-dark'

export const bodyClass =
  'text-[0.9375rem] leading-relaxed text-aib-muted dark:text-aib-muted-dark [&_strong]:font-semibold [&_strong]:text-aib-fg dark:[&_strong]:text-aib-fg-inverse'

export const h2Class =
  'text-[1.375rem] leading-tight font-bold tracking-[-0.02em] text-aib-fg dark:text-aib-fg-inverse'

export const h3Class =
  'text-[0.9375rem] font-semibold text-aib-fg dark:text-aib-fg-inverse'

export const listClass =
  'list-disc space-y-2 pl-5 text-[0.9375rem] leading-relaxed text-aib-muted dark:text-aib-muted-dark [&_strong]:font-semibold [&_strong]:text-aib-fg dark:[&_strong]:text-aib-fg-inverse'

export const richBodyClass = `${bodyClass} [&_a]:text-aib-fg [&_a]:underline [&_a]:underline-offset-2 [&_a]:hover:opacity-70 dark:[&_a]:text-aib-fg-inverse`

export const codeClass =
  'rounded-md bg-aib-surface-muted px-1 py-0.5 font-mono text-[0.86em] text-aib-fg dark:bg-aib-surface-muted-dark dark:text-aib-fg-inverse'

export const metaClass =
  'text-[0.8125rem] font-medium text-aib-muted dark:text-aib-muted-dark'

export const statusClass =
  'text-[0.9375rem] font-semibold text-aib-fg dark:text-aib-fg-inverse'
