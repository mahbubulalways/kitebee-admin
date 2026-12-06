import type { HTMLAttributes } from "react";

interface TableBodyProps extends HTMLAttributes<HTMLTableSectionElement> {}

export default function TableBody({
  children,
  className = "",
  ...props
}: TableBodyProps) {
  return (
    <tbody {...props} className={`divide-y divide-border ${className}`}>
      {children}
    </tbody>
  );
}
