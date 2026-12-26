import { cn } from '@/lib/utils';
function Skeleton({ className, ...props }) {
  return <div className={cn('animate-pulse rounded-xl bg-[#e8eeea]', className)} {...props} />;
}
export { Skeleton };
