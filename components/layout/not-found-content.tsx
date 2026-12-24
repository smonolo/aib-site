'use client'

import { ButtonLink } from '@/components/ui/button-link'
import { aibLocaleHref } from '@/lib/locale'
import { products } from '@/lib/site'
import { pageLeadClass, pageTitleClass } from '@/lib/styles'
import { uiCopy } from '@/lib/ui-copy'
import { useSiteLocale } from '@/lib/use-site-locale'

export function NotFoundContent() {
  const locale = useSiteLocale()
  const copy = uiCopy(locale).notFound

  return (
    <div className="max-w-2xl">
      <h1 className={pageTitleClass}>{copy.title}</h1>
      <p className={`mt-5 ${pageLeadClass}`}>{copy.body}</p>
      <div className="mt-8 flex flex-col gap-2 sm:flex-row">
        <ButtonLink href={aibLocaleHref('/', locale)}>{copy.home}</ButtonLink>
        <ButtonLink
          href={aibLocaleHref(products.camera.path, locale)}
          variant="secondary"
        >
          {products.camera.name}
        </ButtonLink>
        <ButtonLink
          href={aibLocaleHref(products.sitac.path, locale)}
          variant="secondary"
        >
          {products.sitac.name}
        </ButtonLink>
      </div>
    </div>
  )
}
