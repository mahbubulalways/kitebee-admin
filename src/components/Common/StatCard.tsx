function StatCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-text-secondary">{title}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-text-primary">
            {value}
          </h3>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-hover text-text-secondary">
          {icon}
        </div>
      </div>

      <p className="mt-3 text-xs text-text-muted">{description}</p>
    </div>
  );
}

export default StatCard;
