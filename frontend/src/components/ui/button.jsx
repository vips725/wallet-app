import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// shadcn/ui button — Moneta theme (MongoDB leaf green, 8px radius, flat)
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00684a]/40 focus-visible:ring-offset-2 cursor-pointer',
  { variants: {
      variant: {
        default: 'bg-[#00684a] text-white shadow-sm hover:bg-[#00543c]',
        lime: 'bg-[#b9ff66] text-[#001e2b] hover:bg-[#a8f04f]',
        secondary: 'border border-white/25 bg-transparent text-white hover:bg-white/10',
        outline: 'border border-[#c6d2cb] bg-white text-[#33463d] hover:bg-[#eef3f0]',
        ghost: 'text-[#33463d] hover:bg-[#eef3f0]',
        destructive: 'bg-[#b42318] text-white hover:bg-[#912018]',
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
