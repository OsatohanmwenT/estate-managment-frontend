import { Skeleton } from "~/components/ui/skeleton";

export function DashboardListSkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex items-center justify-between p-3 border border-neutral-100 rounded-lg bg-white"
        >
          {/* LEFT: Avatar & Info */}
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-2 w-32" />
            </div>
          </div>

          {/* MIDDLE: Amount & Badge */}
          <div className="text-right space-y-2">
            <Skeleton className="h-3 w-16 ml-auto" />
            <Skeleton className="h-4 w-20 ml-auto" />
          </div>

          {/* RIGHT: Actions */}
          <div className="flex items-center gap-1">
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-8 w-8" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DashboardTableSkeleton() {
  return (
    <div className="space-y-4">
      {/* Table Header */}
      <div className="grid grid-cols-5 gap-4 pb-4 border-b">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-4" />
        ))}
      </div>
      {/* Table Rows */}
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="grid grid-cols-5 gap-4 items-center">
          <Skeleton className="h-4" />
          <div className="space-y-2">
            <Skeleton className="h-4" />
            <Skeleton className="h-3 w-3/4" />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-4 w-20" />
          </div>
          <Skeleton className="h-4" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-8 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}
