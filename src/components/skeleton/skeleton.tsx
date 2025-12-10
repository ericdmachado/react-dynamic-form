import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn("w-full flex flex-col animate-pulse", className)}>
      <div className="h-[36px] rounded-md bg-white/10"></div>
    </div>
  );
}

Skeleton.displayName = "Skeleton";
