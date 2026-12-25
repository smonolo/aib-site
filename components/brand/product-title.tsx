import { AibMark } from '@/components/brand/aib-mark'
import { products } from '@/lib/site'
import { pageTitleClass } from '@/lib/styles'
import { cn } from '@/lib/utils'

export function ProductTitle({ product }: { product: keyof typeof products }) {
  const [family, name] = products[product].name.split(' ')
  return (
    <h1 className={cn(pageTitleClass, 'flex items-center gap-[0.3em]')}>
      <AibMark variant={product} className="h-[0.86em] w-auto shrink-0" />
      <span>
        <span className="sr-only">{family} </span>
        {name}
      </span>
    </h1>
  )
}
