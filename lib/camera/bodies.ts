import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { AibLocale } from '@/lib/locale'
import { withSectionAnchors } from '@/lib/camera/section-anchors'
import { withTableRoles } from '@/lib/camera/table-roles'

const bodiesDir = join(process.cwd(), 'content/camera/bodies')

function readBody(name: string): string {
  return readFileSync(join(bodiesDir, name), 'utf8').replace(
    /^\s*<h1>[\s\S]*?<\/h1>\s*/,
    ''
  )
}

export function aibGuideBody(locale: AibLocale): string {
  const body = readBody(
    locale === 'en' ? 'field-guide.body.html' : 'guida-operativa.body.html'
  )
  return withSectionAnchors(withTableRoles(body))
}

export function aibChangelogBody(locale: AibLocale): string {
  return locale === 'en'
    ? readBody('changelog.en.body.html')
    : readBody('changelog.body.html')
}
