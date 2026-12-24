import Image from 'next/image'
import { cn } from '@/lib/utils'

const LIGHT_SRC = '/hub-hero-wildfire-light.jpg'
const DARK_SRC = '/hub-hero-wildfire-dark.jpg'

export function WildfirePhoto({
  alt = '',
  sizes,
  priority = false,
  alternate = false,
  className,
}: {
  alt?: string
  sizes: string
  priority?: boolean
  alternate?: boolean
  className?: string
}) {
  const shared = {
    sizes,
    fill: true,
    loading: 'lazy',
    fetchPriority: priority ? 'high' : 'auto',
  } as const

  return (
    <>
      <Image
        {...shared}
        alt={alt}
        src={alternate ? DARK_SRC : LIGHT_SRC}
        className={cn('object-cover dark:hidden', className)}
      />
      <Image
        {...shared}
        alt={alt}
        src={alternate ? LIGHT_SRC : DARK_SRC}
        className={cn('hidden object-cover dark:block', className)}
      />
    </>
  )
}
