import type { HTMLAttributes } from "react";

export type TableDensity = "compact" | "comfortable";

interface TableProps extends HTMLAttributes<HTMLTableElement> {
  density?: TableDensity;
  minWidth?: string;
}

export default function Table({
  children,
  density = "comfortable",
  minWidth = "720px",
  className = "",
  ...props
}: TableProps) {
  return (
    <div className="w-full overflow-hidden  border border-border bg-surface">
      <div className="w-full overflow-x-auto">
        <table
          {...props}
          className={`w-full border-collapse text-left ${
            density === "compact" ? "text-xs" : "text-sm"
          } ${className}`}
          style={{
            minWidth,
            ...props.style,
          }}
        >
          {children}
        </table>
      </div>
    </div>
  );
}
