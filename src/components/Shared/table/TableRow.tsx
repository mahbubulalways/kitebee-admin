import type { HTMLAttributes } from "react";

interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  clickable?: boolean;
}

export default function TableRow({
  children,
  clickable = false,
  className = "",
  ...props
}: TableRowProps) {
  return (
    <tr
      {...props}
      className={`
        transition-colors duration-150
        hover:bg-hover/60
        ${clickable ? "cursor-pointer" : ""}
        ${className}
      `}
    >
      {children}
    </tr>
  );
}
