import { focusRingClass } from '@/lib/focus'
import type { AibLocale } from '@/lib/locale'
import { photos, type PhotoId } from '@/lib/photos'
import { uiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'

const linkClass = cn(
  focusRingClass,
  'rounded-xs underline underline-offset-2 hover:opacity-70'
)

export function PhotoCredit({
  photo,
  locale,
}: {
  photo: PhotoId
  locale: AibLocale
}) {
  const { place, author, source, license } = photos[photo]
  const copy = uiCopy(locale).photos

  return (
    <>
      {copy.label}: {place[locale]},{' '}
      <a href={source} className={linkClass}>
        {author}
      </a>
      ,{' '}
      {license ? (
        <>
          <a href={license.href} className={linkClass} rel="license">
            {license.name}
          </a>
          , {copy.cropped}
        </>
      ) : (
        copy.publicDomain
      )}
      .
    </>
  )
}
