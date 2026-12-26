import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

// App modal built on shadcn/ui Dialog (Radix): focus trap, Esc, aria — glass themed.
export default function Modal({ open, title, onClose, children, wide = false }) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className={wide ? 'max-w-2xl' : ''} aria-label={title}>
        <DialogHeader>
          <span className="eyebrow">Moneta workspace</span>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="sr-only">{title}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
