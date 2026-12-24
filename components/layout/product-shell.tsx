import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { SkipLink } from '@/components/layout/skip-link'
import { shellClass } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function ProductShell({
  subnav,
  children,
}: {
  subnav?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <SkipLink />
      <SiteHeader />
      {subnav ? (
        <div className="sticky top-[calc(env(safe-area-inset-top)+3.25rem)] z-20 border-b border-aib-border-strong bg-aib-canvas sm:top-[calc(env(safe-area-inset-top)+4rem)] dark:border-aib-border-dark dark:bg-aib-canvas-inverse">
          <div className={shellClass}>{subnav}</div>
        </div>
      ) : null}
      <main
        id="contenuto-principale"
        tabIndex={-1}
        className={cn(
          shellClass,
          'flex-1 pt-12 pb-20 outline-none sm:pt-16 sm:pb-32'
        )}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
