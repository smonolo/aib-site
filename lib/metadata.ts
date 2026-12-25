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
    hub: 'Una bussola su curve di livello, con il logo OpenAIB.',
    camera:
      'Un rilevamento verso un punto lontano su curve di livello, con il logo e la scritta AIB Camera.',
    sitac:
      'Perimetri successivi di un incendio su curve di livello, con il logo e la scritta AIB SITAC.',
  },
  en: {
    hub: 'A compass over contour lines, with the OpenAIB logo.',
    camera:
      'A bearing to a distant point over contour lines, with the logo and the words AIB Camera.',
    sitac:
      'Successive fire perimeters over contour lines, with the logo and the words AIB SITAC.',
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
      icon: { url: '/brand/favicon.svg', type: 'image/svg+xml' },
      apple: '/brand/apple-touch-icon.png',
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
