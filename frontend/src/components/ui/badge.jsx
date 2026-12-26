import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';
// shadcn/ui badge — Moneta theme
const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold [&_svg]:size-3',
  { variants: { variant: {
      default: 'border-white/20 bg-white/10 text-white',
      ink: 'border-[#dde5e0] bg-[#eef3f0] text-[#33463d]',
      outline: 'border-[#c6d2cb] bg-transparent text-[#33463d]',
      muted: 'border-transparent bg-[#eef3f0] text-[#5c6b66]',
  } }, defaultVariants: { variant: 'default' } },
);
function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
export { Badge, badgeVariants };
