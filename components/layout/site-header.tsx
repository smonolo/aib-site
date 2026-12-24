'use client'

import { useEffect, useState } from 'react'
import { MainNavbar } from '@/components/layout/main-navbar'
import { cn } from '@/lib/utils'

function useScrolled() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return scrolled
}

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const scrolled = useScrolled()
  const overHero = overlay && !scrolled

  return (
    <>
      <header
        data-nav={overHero ? 'overlay' : undefined}
        className={cn(
          'group/header inset-x-0 top-0 z-30 w-full pt-[env(safe-area-inset-top)] transition-colors duration-200 motion-reduce:transition-none',
          overHero
            ? 'absolute bg-transparent text-white'
            : 'fixed bg-aib-canvas text-aib-fg dark:bg-aib-canvas-inverse dark:text-aib-fg-inverse'
        )}
      >
        <MainNavbar />
      </header>
      {!overlay ? (
        <div
          className="h-[calc(env(safe-area-inset-top)+3.25rem)] shrink-0 sm:h-[calc(env(safe-area-inset-top)+4rem)]"
          aria-hidden
        />
      ) : null}
    </>
  )
}
