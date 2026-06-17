import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn('skeleton', className)}
      aria-hidden="true"
    />
  );
}

/** A pre-built skeleton that mimics a resume document for the loading screen. */
export function ResumeDocSkeleton() {
  return (
    <div className="flex flex-col gap-[6px] mt-2 px-[14px]">
      <Skeleton className="h-[8px] w-[80%] mb-1" />
      <Skeleton className="h-[6px] w-[90%]" />
      <Skeleton className="h-[6px] w-[70%]" />
      <Skeleton className="h-[6px] w-[85%]" />
      <Skeleton className="h-[6px] w-[60%] mt-[6px]" />
      <Skeleton className="h-[6px] w-[75%]" />
      <Skeleton className="h-[6px] w-[80%]" />
    </div>
  );
}
