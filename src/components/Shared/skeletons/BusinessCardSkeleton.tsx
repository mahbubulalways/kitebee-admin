export function BusinessCardSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-border bg-surface p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-border" />
          <div className="space-y-2">
            <div className="h-3.5 w-32 rounded bg-border" />
            <div className="h-3 w-24 rounded bg-border" />
          </div>
        </div>
        <div className="h-6 w-16 rounded-full bg-border" />
      </div>

      <div className="mt-5 space-y-2">
        <div className="h-3 w-full rounded bg-border" />
        <div className="h-3 w-4/5 rounded bg-border" />
      </div>

      <div className="mt-5 flex justify-between border-t border-border pt-4">
        <div className="h-3 w-28 rounded bg-border" />
        <div className="h-3 w-20 rounded bg-border" />
      </div>
    </div>
  );
}
