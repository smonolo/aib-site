'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn, prefersReducedMotion } from '@/lib/utils'

export function Arrival({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [pending, setPending] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion()) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        const belowScreen = entry.boundingClientRect.top >= window.innerHeight
        setPending(belowScreen)
        if (!belowScreen) observer.disconnect()
      },
      { rootMargin: '0px 0px -20% 0px' }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-pending={pending || undefined}
      className={cn('group/arrival', className)}
    >
      {children}
    </div>
  )
}
