'use client'

import { usePathname } from 'next/navigation'
import {
  ProductSubnav,
  type ProductSubnavItem,
} from '@/components/layout/product-subnav'
import { aibLocaleHref, pathWithoutLocale } from '@/lib/locale'
import { aibSitacCopy } from '@/lib/sitac/copy'
import { SITAC_APP_URL } from '@/lib/site'
import { uiCopy } from '@/lib/ui-copy'
import { useSiteLocale } from '@/lib/use-site-locale'

export function SitacSubnav() {
  const pathname = pathWithoutLocale(usePathname())
  const locale = useSiteLocale()
  const copy = aibSitacCopy(locale)
  const chrome = uiCopy(locale)

  const items: ProductSubnavItem[] = [
    {
      href: aibLocaleHref('/sitac', locale),
      label: 'SITAC',
      active: pathname === '/sitac',
    },
    {
      href: aibLocaleHref('/sitac/guide', locale),
      label: copy.nav.guide,
      active:
        pathname === '/sitac/guide' || pathname.startsWith('/sitac/guide/'),
    },
    {
      href: aibLocaleHref('/sitac/privacy', locale),
      label: copy.nav.privacy,
      active:
        pathname === '/sitac/privacy' || pathname.startsWith('/sitac/privacy/'),
    },
    {
      href: aibLocaleHref('/sitac/terms', locale),
      label: copy.nav.terms,
      active:
        pathname === '/sitac/terms' || pathname.startsWith('/sitac/terms/'),
    },
  ]

  return (
    <ProductSubnav
      ariaLabel={chrome.sitacSubnav}
      items={items}
      action={{ href: SITAC_APP_URL, label: copy.home.appCta }}
    />
  )
}
