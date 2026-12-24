'use client'

import { useState } from 'react'
import { PhotoCredit } from '@/components/brand/photo-credit'
import { StampedPhoto } from '@/components/camera/stamped-photo'
import type { AibLocale } from '@/lib/locale'
import { bodyClass } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function StampReader({
  locale,
  rows,
}: {
  locale: AibLocale
  rows: { value: string; note: string }[]
}) {
  const [activeLine, setActiveLine] = useState<number | null>(null)

  return (
    <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-14">
      <figure className="flex flex-col xl:-ml-22">
        <StampedPhoto
          photo="lasConchas"
          locale={locale}
          sizes="(min-width: 768px) 900px, 130vw"
          className="aspect-4/3 rounded-aib md:aspect-auto md:flex-1"
          stampClassName="text-[3.4cqw]"
          activeLine={activeLine}
        />
        <figcaption className="mt-3 text-[0.8125rem] text-aib-muted xl:pl-22 dark:text-aib-muted-dark">
          <PhotoCredit photo="lasConchas" locale={locale} />
        </figcaption>
      </figure>
      <dl onPointerLeave={() => setActiveLine(null)}>
        {rows.map((row, index) => (
          <div
            key={row.value}
            onPointerEnter={() => setActiveLine(index)}
            className={cn(
              'relative space-y-1 border-t border-aib-border-strong py-4 before:absolute before:inset-y-4 before:-left-3 before:w-0.5 before:origin-top before:bg-aib-brand before:transition-transform before:duration-300 motion-reduce:before:transition-none dark:border-aib-border-dark',
              activeLine !== index && 'before:scale-y-0'
            )}
          >
            <dt className="font-mono text-[0.875rem] font-medium text-aib-fg sm:text-[1rem] dark:text-aib-fg-inverse">
              {row.value}
            </dt>
            <dd className={bodyClass}>{row.note}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
