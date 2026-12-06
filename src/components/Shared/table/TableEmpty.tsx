import type { ReactNode } from "react";
import { LuDatabase, LuSearch } from "react-icons/lu";

interface TableEmptyProps {
  colSpan: number;
  title?: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export default function TableEmpty({
  colSpan,
  title = "No data found",
  description = "There is no data to display right now.",
  icon,
  action,
}: TableEmptyProps) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-14 text-center">
        <div className="mx-auto flex max-w-sm flex-col items-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-hover text-text-secondary">
            {icon ?? <LuDatabase size={22} />}
          </div>

          <h3 className="text-sm font-semibold text-text-primary">{title}</h3>

          <p className="mt-1 text-xs leading-5 text-text-secondary">
            {description}
          </p>

          {action && <div className="mt-4">{action}</div>}
        </div>
      </td>
    </tr>
  );
}
