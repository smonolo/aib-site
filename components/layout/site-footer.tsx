'use client'

import Link from 'next/link'
import { AibMark } from '@/components/brand/aib-mark'
import { Contours } from '@/components/brand/contours'
import { Ridge } from '@/components/brand/ridge'
import { CookieSettingsButton } from '@/components/layout/cookie-settings-button'
import { aibCopy } from '@/lib/camera/copy'
import { focusRingClass } from '@/lib/focus'
import { aibLocaleHref } from '@/lib/locale'
import { aibSitacCopy } from '@/lib/sitac/copy'
import { products, site } from '@/lib/site'
import { shellClass } from '@/lib/styles'
import { uiCopy } from '@/lib/ui-copy'
import { useSiteLocale } from '@/lib/use-site-locale'
import { cn } from '@/lib/utils'

const footerLinkClass = cn(
  focusRingClass,
  'inline-flex min-h-11 min-w-11 touch-manipulation items-center rounded-aib-sm text-[0.9375rem] text-aib-muted transition-colors hover:text-aib-fg motion-reduce:transition-none sm:pointer-fine:min-h-9 dark:text-aib-muted-dark dark:hover:text-aib-fg-inverse'
)

const legalLinkClass = cn(footerLinkClass, 'text-[0.8125rem]')

const siteCommit = process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA

const footerHeadingClass = 'text-[0.9375rem] font-semibold'

export function SiteFooter() {
  const locale = useSiteLocale()
  const copy = uiCopy(locale)
  const camera = aibCopy(locale).nav
  const sitac = aibSitacCopy(locale).nav

  const groups = [
    {
      product: products.camera,
      links: [
        { path: '/camera/guide', label: camera.guide },
        { path: '/camera/changelog', label: camera.changelog },
        { path: '/camera/privacy', label: camera.privacy },
        { path: '/camera/terms', label: camera.terms },
      ],
    },
    {
      product: products.sitac,
      links: [
        { path: '/sitac/guide', label: sitac.guide },
        { path: '/sitac/privacy', label: sitac.privacy },
        { path: '/sitac/terms', label: sitac.terms },
      ],
    },
  ]

  return (
    <footer className="dark relative isolate mt-auto bg-aib-canvas-inverse pb-[env(safe-area-inset-bottom)] text-aib-fg-inverse">
      <Ridge />
      <Contours className="-z-1 mask-[linear-gradient(to_bottom,transparent,black_35%),url(/brand/contours.svg)] mask-intersect text-aib-surface-muted-dark" />
      <div
        className={cn(
          shellClass,
          'grid grid-cols-2 gap-x-6 gap-y-8 py-12 sm:py-16 md:grid-cols-[2fr_1fr_1fr_1fr]'
        )}
      >
        <div className="col-span-2 md:col-span-1">
          <AibMark className="h-12 w-auto" />
          <p className="mt-4 max-w-72 text-[0.9375rem] leading-relaxed text-aib-muted dark:text-aib-muted-dark">
            {copy.footerAbout}
          </p>
        </div>
        <nav aria-label={copy.footerNav} className="contents">
          {groups.map(({ product, links }) => (
            <div key={product.slug}>
              <Link
                href={aibLocaleHref(product.path, locale)}
                className={cn(
                  footerLinkClass,
                  footerHeadingClass,
                  'text-aib-fg dark:text-aib-fg-inverse'
                )}
              >
                {product.name}
              </Link>
              <ul>
                {links.map(link => (
                  <li key={link.path}>
                    <Link
                      href={aibLocaleHref(link.path, locale)}
                      className={footerLinkClass}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={product.repo}
                    className={footerLinkClass}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${copy.footerSource}, ${product.name} (${copy.opensInNewTab})`}
                  >
                    {copy.footerSource}
                  </a>
                </li>
              </ul>
            </div>
          ))}
        </nav>
        <div>
          <h2
            className={cn(
              footerHeadingClass,
              'flex min-h-11 items-center sm:pointer-fine:min-h-9'
            )}
          >
            {copy.footerContacts}
          </h2>
          <address className="flex flex-col items-start not-italic">
            <a href={site.email.href} className={footerLinkClass}>
              {site.email.display}
            </a>
            <a
              href={site.credits.author.href}
              className={footerLinkClass}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`smnl.dev (${copy.opensInNewTab})`}
            >
              smnl.dev
            </a>
          </address>
        </div>
      </div>
      <div
        className={cn(
          shellClass,
          'flex flex-col gap-1 pb-8 text-[0.8125rem] text-aib-muted md:flex-row md:items-center md:justify-between dark:text-aib-muted-dark'
        )}
      >
        <p>
          © {site.copyrightYear} {site.credits.author.name}
        </p>
        <div className="flex flex-wrap gap-x-6">
          <Link
            href={aibLocaleHref('/cookies', locale)}
            className={legalLinkClass}
          >
            {copy.consent.policyLink}
          </Link>
          <CookieSettingsButton className={legalLinkClass}>
            {copy.consent.settings}
          </CookieSettingsButton>
          {siteCommit ? (
            <a
              href={`${site.credits.repository.href}/commit/${siteCommit}`}
              className={legalLinkClass}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${copy.footerSiteCommit} ${siteCommit.slice(0, 7)} (${copy.opensInNewTab})`}
            >
              {copy.footerSiteCommit}
              <span className="ml-1.5 font-mono">{siteCommit.slice(0, 7)}</span>
            </a>
          ) : null}
        </div>
        <p>{copy.footerUnaffiliated}</p>
      </div>
    </footer>
  )
}
