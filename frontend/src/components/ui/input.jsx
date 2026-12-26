import * as React from 'react';
import { cn } from '@/lib/utils';
// shadcn/ui input — Moneta theme
const Input = React.forwardRef(({ className, type, ...props }, ref) => (
  <input type={type} ref={ref} className={cn(
    'flex h-11 w-full rounded-lg border border-[#c6d2cb] bg-white px-3.5 py-2 text-base text-[#12211b] transition-colors placeholder:text-[#8a9791] focus-visible:border-[#00684a] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#00684a]/15 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
    className)} {...props} />
));
Input.displayName = 'Input';
export { Input };
