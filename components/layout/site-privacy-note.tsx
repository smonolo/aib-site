import Link from 'next/link'
import { aibLocaleHref, type AibLocale } from '@/lib/locale'
import { bodyClass } from '@/lib/styles'
import { uiCopy } from '@/lib/ui-copy'

export function SitePrivacyNote({ locale }: { locale: AibLocale }) {
  const copy = uiCopy(locale).consent
  return (
    <p className={bodyClass}>
      {copy.appPolicyNote}{' '}
      <Link href={aibLocaleHref('/cookies', locale)} className="aib-link">
        {copy.policyLink}
      </Link>
      .
    </p>
  )
}
