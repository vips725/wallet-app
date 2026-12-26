import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// shadcn/ui badge, themed to Moneta's lime + ink identity
const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border border-[#191a23] px-2.5 py-1 text-[11px] font-semibold transition-colors [&_svg]:size-3',
  {
    variants: {
      variant: {
        default: 'bg-[#b9ff66] text-[#191a23]',
        ink: 'bg-[#191a23] text-white',
        outline: 'bg-white text-[#191a23]',
        muted: 'border-transparent bg-[#f3f3f3] text-[#5d5f6b]',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
