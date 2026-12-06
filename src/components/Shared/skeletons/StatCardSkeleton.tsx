const StatCardSkeleton = () => {
  return (
    <div className="animate-pulse rounded-xl border border-border bg-surface p-4">
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <div className="h-4 w-32 rounded bg-border" />
          <div className="h-8 w-20 rounded bg-border" />
        </div>

        <div className="h-10 w-10 rounded-lg bg-border" />
      </div>

      <div className="mt-3 h-3 w-40 rounded bg-border" />
    </div>
  );
};

export default StatCardSkeleton;
