function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        active
          ? "bg-brand-accent/10 text-brand-accent"
          : "bg-hover text-text-secondary"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-brand-accent" : "bg-text-muted"
        }`}
      />
      {active ? "Active" : "Inactive"}
    </span>
  );
}

export default StatusBadge;
