import type { ThHTMLAttributes, TdHTMLAttributes, ReactNode } from "react";

interface BaseProps {
  children?: ReactNode;
  className?: string;
  align?: "left" | "center" | "right";
}

type TableDataProps =
  | (BaseProps & {
      as?: "td";
      colSpan?: number;
      rowSpan?: number;
    } & Omit<
        TdHTMLAttributes<HTMLTableCellElement>,
        "children" | "className" | "align" | "colSpan" | "rowSpan"
      >)
  | (BaseProps & {
      as: "th";
      colSpan?: number;
      rowSpan?: number;
      scope?: "col" | "row" | "colgroup" | "rowgroup";
    } & Omit<
        ThHTMLAttributes<HTMLTableCellElement>,
        "children" | "className" | "align" | "colSpan" | "rowSpan"
      >);

export default function TableData({
  as = "td",
  children,
  className = "",
  align = "left",
  ...props
}: TableDataProps) {
  const Component = as;

  const alignment = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  const baseClass = `
    px-4 py-3.5
    ${alignment}
    ${
      as === "th"
        ? "text-xs font-semibold uppercase tracking-wider text-text-secondary whitespace-nowrap"
        : "text-sm text-text-primary"
    }
    ${className}
  `;

  return (
    <Component {...props} className={baseClass}>
      {children}
    </Component>
  );
}
