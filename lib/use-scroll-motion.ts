import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/lib/utils'

export type ScrollProgress = { page: number; screen: number }

const clamp = (value: number) => Math.min(1, Math.max(0, value))

function readScrollProgress(): ScrollProgress {
  const { scrollHeight, clientHeight } = document.documentElement
  const scrollable = scrollHeight - window.innerHeight
  return {
    page: scrollable > 0 ? clamp(window.scrollY / scrollable) : 0,
    screen: clamp(window.scrollY / clientHeight),
  }
}

export function useScrollMotion<T extends HTMLElement | SVGElement>(
  toTransform: (progress: ScrollProgress) => string
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion()) return
    const update = () => {
      element.style.transform = toTransform(readScrollProgress())
    }
    const pageResize = new ResizeObserver(update)
    pageResize.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      pageResize.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [toTransform])

  return ref
}
