import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
// shadcn/ui dialog — Moneta theme
const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;
const DialogOverlay = React.forwardRef(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay ref={ref} className={cn('fixed inset-0 z-50 bg-[#001e2b]/50 backdrop-blur-[2px] data-[state=open]:animate-[fadeIn_.2s_ease] data-[state=closed]:animate-[fadeOut_.15s_ease]', className)} {...props} />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;
const DialogContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content ref={ref} className={cn(
      'fixed left-1/2 top-1/2 z-50 grid w-[calc(100vw-2rem)] max-w-lg [transform:translate(-50%,-50%)] gap-4 rounded-2xl border border-[#dde5e0] bg-white p-6 text-[#12211b] shadow-[0_24px_64px_-16px_rgba(0,30,43,.35)] duration-200 data-[state=open]:animate-[dialogIn_.28s_cubic-bezier(.22,1,.36,1)] data-[state=closed]:animate-[fadeOut_.15s_ease] max-h-[calc(100dvh-2rem)] overflow-y-auto',
      className)} {...props}>
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 grid size-9 place-items-center rounded-lg text-[#8a9791] transition hover:bg-[#eef3f0] hover:text-[#12211b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00684a]/40" aria-label="Close dialog">
        <X className="size-4" />
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;
const DialogHeader = ({ className, ...props }) => (<div className={cn('flex flex-col space-y-1.5 text-left', className)} {...props} />);
DialogHeader.displayName = 'DialogHeader';
const DialogFooter = ({ className, ...props }) => (<div className={cn('flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2', className)} {...props} />);
DialogFooter.displayName = 'DialogFooter';
const DialogTitle = React.forwardRef(({ className, ...props }, ref) => (
  <DialogPrimitive.Title ref={ref} className={cn('text-xl font-bold leading-none tracking-tight', className)} {...props} />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;
const DialogDescription = React.forwardRef(({ className, ...props }, ref) => (
  <DialogPrimitive.Description ref={ref} className={cn('text-sm text-[#5c6b66]', className)} {...props} />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;
export { Dialog, DialogPortal, DialogOverlay, DialogTrigger, DialogClose, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription };
