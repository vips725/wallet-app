import * as React from 'react';
import { cn } from '@/lib/utils';
// shadcn/ui card — frosted glass
const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('rounded-[24px] border border-white/15 bg-white/[.08] text-emerald-50 shadow-[0_20px_50px_rgba(0,0,0,.35),inset_0_1px_0_rgba(255,255,255,.18)] backdrop-blur-xl', className)} {...props} />
));
Card.displayName = 'Card';
const CardHeader = React.forwardRef(({ className, ...props }, ref) => (<div ref={ref} className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />));
CardHeader.displayName = 'CardHeader';
const CardTitle = React.forwardRef(({ className, ...props }, ref) => (<div ref={ref} className={cn('text-lg font-semibold leading-none tracking-tight', className)} {...props} />));
CardTitle.displayName = 'CardTitle';
const CardDescription = React.forwardRef(({ className, ...props }, ref) => (<div ref={ref} className={cn('text-sm text-emerald-100/60', className)} {...props} />));
CardDescription.displayName = 'CardDescription';
const CardContent = React.forwardRef(({ className, ...props }, ref) => (<div ref={ref} className={cn('p-6 pt-0', className)} {...props} />));
CardContent.displayName = 'CardContent';
export { Card, CardHeader, CardTitle, CardDescription, CardContent };
