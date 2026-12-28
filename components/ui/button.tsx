import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center gap-2 border border-transparent text-[0.875rem] font-semibold whitespace-nowrap transition-[color,background-color,opacity,scale] duration-150 outline-none active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 select-none focus-visible:ring-2 focus-visible:ring-aib-fg dark:focus-visible:ring-aib-fg-inverse focus-visible:ring-offset-2 focus-visible:ring-offset-aib-canvas disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40 dark:focus-visible:ring-offset-aib-canvas-inverse [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[18px]",
  {
    variants: {
      variant: {
        default:
          'bg-aib-fg text-aib-fg-inverse hover:bg-aib-track-active dark:bg-aib-fg-inverse dark:text-aib-fg dark:hover:bg-aib-border-strong',
        secondary:
          'bg-aib-surface-muted text-aib-fg hover:bg-aib-border-strong dark:bg-aib-surface-muted-dark dark:text-aib-fg-inverse dark:hover:bg-aib-track-active',
        ghost:
          'bg-transparent text-aib-muted hover:opacity-70 dark:text-aib-muted-dark',
        quiet:
          'justify-start bg-transparent text-aib-track-idle hover:opacity-70 dark:text-aib-track-idle-dark',
        destructive: 'bg-aib-brand text-aib-fg-inverse hover:opacity-70',
      },
      size: {
        default: 'min-h-[52px] rounded-aib px-3',
        sm: 'min-h-11 rounded-aib-sm px-4 text-[0.875rem]',
        xs: 'min-h-11 rounded-aib-sm px-2.5 text-[0.75rem] font-medium',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
