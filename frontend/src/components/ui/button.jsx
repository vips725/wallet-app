import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// shadcn/ui button — Moneta glass-green theme
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 hover:-translate-y-px active:translate-y-0 active:scale-[.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950 cursor-pointer',
  { variants: {
      variant: {
        default: 'bg-lime-300 text-emerald-950 shadow-[0_8px_24px_rgba(163,230,53,.35),inset_0_1px_0_rgba(255,255,255,.6)] hover:bg-lime-200',
        lime: 'bg-lime-300 text-emerald-950 shadow-[0_8px_24px_rgba(163,230,53,.35)] hover:bg-lime-200',
        secondary: 'border border-white/20 bg-white/10 text-emerald-50 backdrop-blur-md hover:bg-white/20',
        ghost: 'text-emerald-100/80 hover:bg-white/10 hover:text-white',
        destructive: 'bg-red-400/90 text-white shadow-[0_8px_24px_rgba(248,113,113,.3)] hover:bg-red-400',
      },
      size: { default: 'h-11 px-5', sm: 'h-9 px-3.5 text-[13px]', lg: 'h-12 px-7 text-[15px]', icon: 'h-10 w-10' },
    }, defaultVariants: { variant: 'default', size: 'default' } },
);
const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = 'Button';
export { Button, buttonVariants };
