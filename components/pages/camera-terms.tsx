import type { Metadata } from 'next'
import { aibCopy } from '@/lib/camera/copy'
import { aibHtml } from '@/lib/camera/html'
import {
  bodyClass,
  h2Class,
  listClass,
  metaClass,
  pageTitleClass,
  richBodyClass,
} from '@/lib/styles'
import type { AibLocale } from '@/lib/locale'
import { pageMetadata } from '@/lib/metadata'

export function cameraTermsMetadata(locale: AibLocale): Metadata {
  const copy = aibCopy(locale)
  return pageMetadata({
    path: '/camera/terms',
    locale,
    title: copy.terms.title,
    description: copy.terms.description,
    card: 'camera',
  })
}

export function CameraTermsPage({ locale }: { locale: AibLocale }) {
  const copy = aibCopy(locale)
  const privacyBody = aibHtml(copy.terms.privacyBodyHtml, { locale })
  const contactsBody = aibHtml(copy.terms.contactsBodyHtml, { locale })
  const contactsMail = aibHtml(copy.terms.contactsMailHtml, { locale })

  return (
    <article className="max-w-3xl space-y-10">
      <header className="space-y-3">
        <h1 className={pageTitleClass}>{copy.terms.heading}</h1>
        <p className={metaClass}>{copy.terms.updated}</p>
      </header>

      <div className={`space-y-4 ${bodyClass}`}>
        <p dangerouslySetInnerHTML={{ __html: copy.terms.intro1Html }} />
        <p dangerouslySetInnerHTML={{ __html: copy.terms.intro2Html }} />
      </div>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.terms.whoTitle}</h2>
        <p
          className={bodyClass}
          dangerouslySetInnerHTML={{ __html: copy.terms.whoBodyHtml }}
        />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.terms.purposeTitle}</h2>
        <p
          className={bodyClass}
          dangerouslySetInnerHTML={{ __html: copy.terms.purposeBodyHtml }}
        />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.terms.allowedTitle}</h2>
        <ul className={listClass}>
          {copy.terms.allowed.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.terms.aimTitle}</h2>
        <p
          className={bodyClass}
          dangerouslySetInnerHTML={{ __html: copy.terms.aimBodyHtml }}
        />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.terms.asIsTitle}</h2>
        <p
          className={bodyClass}
          dangerouslySetInnerHTML={{ __html: copy.terms.asIsBody1Html }}
        />
        <p
          className={bodyClass}
          dangerouslySetInnerHTML={{ __html: copy.terms.asIsBody2Html }}
        />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.terms.liabilityTitle}</h2>
        <p className={bodyClass}>{copy.terms.liabilityBody}</p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.terms.privacyTitle}</h2>
        <p
          className={richBodyClass}
          dangerouslySetInnerHTML={{ __html: privacyBody }}
        />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.terms.ipTitle}</h2>
        <p
          className={bodyClass}
          dangerouslySetInnerHTML={{ __html: copy.terms.ipBodyHtml }}
        />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.terms.updatesTitle}</h2>
        <p className={bodyClass}>{copy.terms.updatesBody}</p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>{copy.terms.contactsTitle}</h2>
        <p
          className={richBodyClass}
          dangerouslySetInnerHTML={{ __html: contactsBody }}
        />
        <p
          className={richBodyClass}
          dangerouslySetInnerHTML={{ __html: contactsMail }}
        />
      </section>
    </article>
  )
}
