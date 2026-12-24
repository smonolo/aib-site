import { aibCopy } from '@/lib/camera/copy'
import { aibLocaleHref, type AibLocale } from '@/lib/locale'
import { aibSitacCopy } from '@/lib/sitac/copy'
import { absoluteUrl, products, site } from '@/lib/site'

const author = {
  '@type': 'Person',
  name: site.credits.author.name,
  url: site.credits.author.href,
}

export function websiteStructuredData() {
  return {
    '@type': 'WebSite',
    name: site.name,
    alternateName: new URL(absoluteUrl('/')).hostname,
    url: absoluteUrl('/'),
    inLanguage: ['it', 'en'],
    author,
  }
}

export function cameraStructuredData(locale: AibLocale) {
  const { home } = aibCopy(locale)
  return {
    '@type': 'MobileApplication',
    name: products.camera.name,
    description: home.description,
    url: absoluteUrl(aibLocaleHref(products.camera.path, locale)),
    image: absoluteUrl('/camera/icon.png'),
    applicationCategory: 'PhotographyApplication',
    operatingSystem: 'iOS',
    installUrl: home.appStoreUrl,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
    author,
  }
}

export function sitacStructuredData(locale: AibLocale) {
  return {
    '@type': 'WebApplication',
    name: products.sitac.name,
    description: aibSitacCopy(locale).home.description,
    url: products.sitac.appUrl,
    mainEntityOfPage: absoluteUrl(aibLocaleHref(products.sitac.path, locale)),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    author,
  }
}
