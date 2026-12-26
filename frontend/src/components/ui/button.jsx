import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// shadcn/ui button, themed to Moneta's lime + ink identity
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[14px] border border-[#191a23] text-sm font-medium transition-all duration-150 hover:-translate-y-px active:translate-y-0 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6fbf1d] focus-visible:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'bg-[#191a23] text-white shadow-[0_3px_0_#191a23] hover:bg-[#b9ff66] hover:text-[#191a23]',
        lime: 'bg-[#b9ff66] text-[#191a23] shadow-[0_3px_0_#191a23] hover:bg-[#a5f04d]',
        secondary: 'bg-white text-[#191a23] hover:bg-[#f3f3f3]',
        ghost: 'border-transparent bg-transparent hover:bg-[#f3f3f3]',
        destructive: 'bg-[#c0392b] text-white hover:bg-[#a93226]',
      },
      size: {
        default: 'h-11 px-5',
        sm: 'h-9 rounded-xl px-3.5 text-[13px]',
        lg: 'h-12 px-7 text-[15px]',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = 'Button';

export { Button, buttonVariants };
