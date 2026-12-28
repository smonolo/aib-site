import { Contours } from '@/components/brand/contours'
import { Ruler } from '@/components/brand/ruler'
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
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip">
      <Contours className="bottom-auto -z-1 h-[44rem] mask-[linear-gradient(to_bottom,black_20%,transparent),url(/brand/contours.svg)] mask-intersect text-aib-border-strong/35 dark:text-aib-surface-muted-dark/50" />
      <SkipLink />
      <SiteHeader ruler={!subnav} />
      {subnav ? (
        <div className="h-13 shrink-0">
          <div className="fixed inset-x-0 top-[calc(env(safe-area-inset-top)+3.25rem)] z-20 bg-aib-canvas sm:top-[calc(env(safe-area-inset-top)+4rem)] dark:bg-aib-canvas-inverse short:relative short:top-0 sm:short:top-0">
            <Ruler />
            <div className={cn(shellClass, 'relative')}>{subnav}</div>
          </div>
        </div>
      ) : null}
      <main
        id="contenuto-principale"
        tabIndex={-1}
        className={cn(
          shellClass,
          'flex-1 pt-12 pb-32 outline-none sm:pt-16 sm:pb-52'
        )}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
