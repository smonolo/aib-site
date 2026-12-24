'use client'

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import type { ReactNode } from 'react'
import { AppIcon } from '@/components/icons/app-icon'
import { focusRingSurfaceClass, touchTargetClass } from '@/lib/focus'
import { cn } from '@/lib/utils'

export const DialogTitle = DialogPrimitive.Title

export function Dialog({
  open,
  onClose,
  closeLabel,
  children,
}: {
  open: boolean
  onClose: () => void
  closeLabel: string
  children: ReactNode
}) {
  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={next => {
        if (!next) onClose()
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/50 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <DialogPrimitive.Viewport className="fixed inset-0 z-50 flex items-end justify-center p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:items-center sm:p-4">
          <DialogPrimitive.Popup className="relative max-h-full w-full max-w-md overflow-y-auto overscroll-contain rounded-aib bg-aib-surface text-aib-fg transition duration-200 outline-none data-ending-style:translate-y-4 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0 motion-reduce:transition-none dark:bg-aib-surface-dark dark:text-aib-fg-inverse">
            <div className="sticky top-0 z-1 h-0">
              <DialogPrimitive.Close
                aria-label={closeLabel}
                className={cn(
                  touchTargetClass,
                  focusRingSurfaceClass,
                  'absolute top-3 right-3 flex items-center justify-center rounded-full bg-aib-surface transition-colors hover:bg-aib-surface-muted motion-reduce:transition-none dark:bg-aib-surface-dark dark:hover:bg-aib-surface-muted-dark'
                )}
              >
                <AppIcon name="close" size={20} />
              </DialogPrimitive.Close>
            </div>
            {children}
          </DialogPrimitive.Popup>
        </DialogPrimitive.Viewport>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
