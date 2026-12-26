import type { Metadata } from 'next'
import { aibCopy } from '@/lib/camera/copy'
import type { AibLocale } from '@/lib/locale'
import { pageMetadata } from '@/lib/metadata'
import { site } from '@/lib/site'
import {
  bodyClass,
  h2Class,
  listClass,
  metaClass,
  pageTitleClass,
} from '@/lib/styles'

export function cameraAccessibilityMetadata(locale: AibLocale): Metadata {
  const copy = aibCopy(locale).accessibility
  return pageMetadata({
    path: '/camera/accessibility',
    locale,
    title: copy.title,
    description: copy.description,
    card: 'camera',
  })
}

function DefinitionRows({
  items,
}: {
  items: { title: string; body: string }[]
}) {
  return (
    <dl className="border-b border-aib-border-strong dark:border-aib-border-dark">
      {items.map(item => (
        <div
          key={item.title}
          className="space-y-1 border-t border-aib-border-strong py-4 dark:border-aib-border-dark"
        >
          <dt className="text-[0.9375rem] font-semibold">{item.title}</dt>
          <dd className={bodyClass}>{item.body}</dd>
        </div>
      ))}
    </dl>
  )
}

export function CameraAccessibilityPage({ locale }: { locale: AibLocale }) {
  const copy = aibCopy(locale).accessibility

  return (
    <article className="max-w-3xl space-y-10">
      <header className="space-y-3">
        <h1 className={pageTitleClass}>{copy.heading}</h1>
        <p className={metaClass}>{copy.updated}</p>
      </header>

      <p className={bodyClass}>{copy.intro}</p>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.supportTitle}</h2>
        <DefinitionRows items={copy.support} />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.gesturesTitle}</h2>
        <p className={bodyClass}>{copy.gesturesLead}</p>
        <DefinitionRows items={copy.gestures} />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.limitsTitle}</h2>
        <p className={bodyClass}>{copy.limitsLead}</p>
        <ul className={listClass}>
          {copy.limits.map(limit => (
            <li key={limit}>{limit}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.contactTitle}</h2>
        <p className={bodyClass}>
          {copy.contactBody}{' '}
          <a href={site.email.href} className="aib-link">
            {site.email.display}
          </a>
          .
        </p>
        <p className={bodyClass}>{copy.contactEmergency}</p>
      </section>
    </article>
  )
}
