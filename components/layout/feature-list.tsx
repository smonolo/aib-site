import { cn } from '@/lib/utils'

export function FeatureList({
  items,
  dense = false,
}: {
  items: { title: string; body: string }[]
  dense?: boolean
}) {
  return (
    <ul
      className={cn('grid gap-x-10 sm:grid-cols-2', dense && 'md:grid-cols-3')}
    >
      {items.map(item => (
        <li
          key={item.title}
          className="border-t border-aib-border-strong py-5 dark:border-aib-border-dark"
        >
          <h3 className="text-[1.0625rem] font-semibold text-aib-fg dark:text-aib-fg-inverse">
            {item.title}
          </h3>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-aib-muted dark:text-aib-muted-dark">
            {item.body}
          </p>
        </li>
      ))}
    </ul>
  )
}
