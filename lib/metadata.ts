import type { Metadata, Viewport } from 'next'
import { aibLocaleHref, type AibLocale } from '@/lib/locale'
import { absoluteUrl, site, SITE_ORIGIN } from '@/lib/site'
import { uiCopy } from '@/lib/ui-copy'

const OPEN_GRAPH_LOCALES: Record<AibLocale, string> = {
  it: 'it_IT',
  en: 'en_GB',
}

export type ShareCard = 'hub' | 'camera' | 'sitac'

const SHARE_CARD_ALT: Record<AibLocale, Record<ShareCard, string>> = {
  it: {
    hub: 'Fiamme lungo un crinale sotto una nube di fumo, con il logo AIB.',
    camera:
      'Colonna di fumo dietro gli alberi, con il logo AIB e la scritta AIB Camera.',
    sitac:
      'Curve di livello su fondo scuro, con il logo AIB e la scritta AIB SITAC.',
  },
  en: {
    hub: 'Flames along a ridge under a smoke cloud, with the AIB logo.',
    camera:
      'Smoke column behind trees, with the AIB logo and the words AIB Camera.',
    sitac:
      'Contour lines on a dark background, with the AIB logo and the words AIB SITAC.',
  },
}

export function localeAlternates(path: string) {
  const italian = absoluteUrl(path)
  return {
    it: italian,
    en: absoluteUrl(aibLocaleHref(path, 'en')),
    'x-default': italian,
  }
}

export function pageMetadata({
  path,
  locale,
  title,
  description,
  card,
}: {
  path: string
  locale: AibLocale
  title: string
  description: string
  card: ShareCard
}): Metadata {
  const url = absoluteUrl(aibLocaleHref(path, locale))
  const image = {
    url: `/og/${card}-${locale}.jpg`,
    width: 1200,
    height: 630,
    alt: SHARE_CARD_ALT[locale][card],
  }

  return {
    title,
    description,
    robots: { 'max-image-preview': 'large' },
    alternates: {
      canonical: url,
      languages: localeAlternates(path),
    },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: OPEN_GRAPH_LOCALES[locale],
      alternateLocale: OPEN_GRAPH_LOCALES[locale === 'it' ? 'en' : 'it'],
      title,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@stmonolo',
      creator: '@stmonolo',
      title,
      description,
      images: [image],
    },
  }
}

export function rootMetadata(locale: AibLocale): Metadata {
  const copy = uiCopy(locale).hub
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: copy.metaTitle,
    description: copy.metaDescription,
    authors: [{ name: 'Stefano Monolo', url: 'https://smnl.dev' }],
    creator: 'Stefano Monolo',
    icons: {
      icon: '/camera/favicon.png',
      apple: '/camera/apple-touch-icon.png',
    },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F5F5' },
    { media: '(prefers-color-scheme: dark)', color: '#111111' },
  ],
  colorScheme: 'light dark',
}
