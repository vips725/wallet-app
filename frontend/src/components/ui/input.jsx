import * as React from 'react';
import { cn } from '@/lib/utils';
// shadcn/ui input — glass field
const Input = React.forwardRef(({ className, type, ...props }, ref) => (
  <input type={type} ref={ref} className={cn(
    'flex h-11 w-full rounded-2xl border border-white/15 bg-white/[.07] px-4 py-2 text-base text-emerald-50 shadow-[inset_0_1px_0_rgba(255,255,255,.12)] backdrop-blur-md transition-colors placeholder:text-emerald-100/40 focus-visible:border-lime-300/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300/40 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm [color-scheme:dark]',
    className)} {...props} />
));
Input.displayName = 'Input';
export { Input };
