import { Skeleton as BaseSkeleton } from "@/components";

export function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="flex flex-col gap-[5px]">
      <BaseSkeleton className="h-[10px] max-w-[30px]" />
      {Array.from({ length: lines }).map((_, index) => (
        <div key={`x-${index}`} className="flex flex-col gap-[5px]">
          <BaseSkeleton className="h-[10px] max-w-[100px] ml-4" />
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={`y-${index}`} className="flex flex-col gap-[5px]">
              <BaseSkeleton className="h-[10px] max-w-[100px] ml-8" />
            </div>
          ))}
          <BaseSkeleton className="h-[10px] max-w-[100px] ml-4" />
        </div>
      ))}
      <BaseSkeleton className="h-[10px] max-w-[30px]" />
    </div>
  );
}

Skeleton.displayName = "Skeleton";
