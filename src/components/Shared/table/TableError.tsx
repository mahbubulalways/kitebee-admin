import type { ReactNode } from "react";
import { FiAlertCircle } from "react-icons/fi";
import { LuRefreshCw } from "react-icons/lu";

interface TableErrorProps {
  colSpan: number;
  title?: string;
  description?: string;
  icon?: ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
}

export default function TableError({
  colSpan,
  title = "Something went wrong",
  description = "We couldn't load the data. Please try again.",
  icon,
  onRetry,
  retryLabel = "Try again",
}: TableErrorProps) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-14 text-center">
        <div className="mx-auto flex max-w-sm flex-col items-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-danger/10 text-danger">
            {icon ?? <FiAlertCircle size={22} />}
          </div>

          <h3 className="text-sm font-semibold text-text-primary">{title}</h3>

          <p className="mt-1 text-xs leading-5 text-text-secondary">
            {description}
          </p>

          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex h-9 items-center gap-2 rounded-lg border border-border px-3 text-xs font-medium text-text-primary transition-colors hover:bg-hover"
            >
              <LuRefreshCw size={14} />
              {retryLabel}
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}
