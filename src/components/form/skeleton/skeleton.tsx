import { Skeleton as BaseSkeleton } from "@/components";

export function Skeleton({ fields = 3 }: { fields?: number }) {
  return (
    <div className="flex flex-col mt-3 gap-4">
      {Array.from({ length: fields }).map((_, index) => (
        <div key={`form-skeleton-${index}`} className="flex flex-col gap-2">
          <BaseSkeleton className="h-[12px] max-w-[100px] mx-3" />
          <BaseSkeleton className="h-[36px] w-full" />
        </div>
      ))}
    </div>
  );
}

Skeleton.displayName = "Skeleton";
