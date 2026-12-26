import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';
const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors [&_svg]:size-3',
  { variants: { variant: {
      default: 'border-lime-300/40 bg-lime-300/15 text-lime-200',
      ink: 'border-white/20 bg-white/10 text-emerald-50 backdrop-blur-md',
      outline: 'border-white/25 bg-transparent text-emerald-100',
      muted: 'border-transparent bg-white/10 text-emerald-100/70',
  } }, defaultVariants: { variant: 'default' } },
);
function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
export { Badge, badgeVariants };
