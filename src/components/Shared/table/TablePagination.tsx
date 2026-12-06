"use client";

import {
  LuChevronLeft,
  LuChevronRight,
  LuChevronsLeft,
  LuChevronsRight,
} from "react-icons/lu";

interface TablePaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
  showPageSize?: boolean;
  showInfo?: boolean;
}

export default function TablePagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [5, 10, 20, 50],
  showPageSize = true,
  showInfo = true,
}: TablePaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  const start = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const end = Math.min(safePage * pageSize, totalItems);

  const buttonClass = `
    flex h-8 w-8 items-center justify-center rounded-lg
    border border-border text-text-secondary
    transition-colors hover:bg-hover hover:text-text-primary
    disabled:pointer-events-none disabled:opacity-40
  `;

  return (
    <div className="flex flex-col gap-3 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-4">
        {showInfo && (
          <p className="text-xs text-text-secondary">
            Showing{" "}
            <span className="font-semibold text-text-primary">
              {start}-{end}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-text-primary">
              {totalItems}
            </span>
          </p>
        )}

        {showPageSize && onPageSizeChange && (
          <div className="flex items-center gap-2">
            <label
              htmlFor="table-page-size"
              className="text-xs text-text-secondary"
            >
              Rows:
            </label>

            <select
              id="table-page-size"
              value={pageSize}
              onChange={(event) => {
                onPageSizeChange(Number(event.target.value));
                onPageChange(1);
              }}
              className="h-8 rounded-lg border border-border bg-surface px-2 text-xs text-text-primary outline-none focus:border-brand-primary"
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="First page"
          disabled={safePage === 1}
          onClick={() => onPageChange(1)}
          className={buttonClass}
        >
          <LuChevronsLeft size={15} />
        </button>

        <button
          type="button"
          aria-label="Previous page"
          disabled={safePage === 1}
          onClick={() => onPageChange(safePage - 1)}
          className={buttonClass}
        >
          <LuChevronLeft size={15} />
        </button>

        <span className="min-w-20 px-2 text-center text-xs font-medium text-text-primary">
          Page {safePage} of {totalPages}
        </span>

        <button
          type="button"
          aria-label="Next page"
          disabled={safePage === totalPages}
          onClick={() => onPageChange(safePage + 1)}
          className={buttonClass}
        >
          <LuChevronRight size={15} />
        </button>

        <button
          type="button"
          aria-label="Last page"
          disabled={safePage === totalPages}
          onClick={() => onPageChange(totalPages)}
          className={buttonClass}
        >
          <LuChevronsRight size={15} />
        </button>
      </div>
    </div>
  );
}
