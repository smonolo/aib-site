import { Geist, Geist_Mono } from 'next/font/google'
import { ConsentBanner } from '@/components/layout/consent-banner'
import { GoogleAnalytics } from '@/components/layout/google-analytics'
import { LocaleProvider } from '@/components/layout/locale-provider'
import type { AibLocale } from '@/lib/locale'
import { themeBootScript } from '@/lib/theme'
import { cn } from '@/lib/utils'
import '@/app/globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export function RootDocument({
  locale,
  children,
}: {
  locale: AibLocale
  children: React.ReactNode
}) {
  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={cn(
        geistSans.variable,
        geistMono.variable,
        'h-full font-sans antialiased'
      )}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-aib-canvas text-aib-fg antialiased dark:bg-aib-canvas-inverse dark:text-aib-fg-inverse">
        <LocaleProvider locale={locale}>
          {children}
          <ConsentBanner />
        </LocaleProvider>
        <GoogleAnalytics />
      </body>
    </html>
  )
}
