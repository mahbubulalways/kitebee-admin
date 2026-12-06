import type { HTMLAttributes } from "react";

interface TableHeadProps extends HTMLAttributes<HTMLTableSectionElement> {}

export default function TableHead({
  children,
  className = "",
  ...props
}: TableHeadProps) {
  return (
    <thead
      {...props}
      className={`border-b border-border bg-hover/60 ${className}`}
    >
      {children}
    </thead>
  );
}
