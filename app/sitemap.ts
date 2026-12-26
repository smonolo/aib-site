import type { MetadataRoute } from 'next'
import { localeAlternates } from '@/lib/metadata'

const routes = [
  '/',
  '/camera',
  '/camera/guide',
  '/camera/changelog',
  '/camera/privacy',
  '/camera/terms',
  '/camera/accessibility',
  '/sitac',
  '/sitac/guide',
  '/sitac/privacy',
  '/sitac/terms',
  '/brand',
  '/cookies',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap(path => {
    const languages = localeAlternates(path)
    return [languages.it, languages.en].map(url => ({
      url,
      alternates: { languages },
    }))
  })
}
