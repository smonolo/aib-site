import { SurveyPlate } from '@/components/brand/drawing'
import type { DrawingId } from '@/lib/brand/drawings'
import { cellGridClass, cellClass } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function FeatureList({
  items,
  plates,
  dense = false,
}: {
  items: { title: string; body: string }[]
  plates: readonly DrawingId[]
  dense?: boolean
}) {
  return (
    <ul
      className={cn(cellGridClass, 'sm:grid-cols-2', dense && 'md:grid-cols-3')}
    >
      {items.map((item, index) => (
        <li key={item.title} className={cn(cellClass, 'group')}>
          <SurveyPlate drawing={plates[index]} />
          <div className="p-5 sm:p-6">
            <h3 className="text-[1.0625rem] font-semibold text-aib-fg dark:text-aib-fg-inverse">
              {item.title}
            </h3>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-aib-muted dark:text-aib-muted-dark">
              {item.body}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
