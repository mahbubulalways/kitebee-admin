interface TableLoadingProps {
  rows?: number;
  columns: number;
}

export default function TableLoading({ rows = 5, columns }: TableLoadingProps) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <tr key={rowIndex} className="border-b border-border last:border-0">
          {Array.from({ length: columns }).map((_, columnIndex) => (
            <td key={columnIndex} className="px-4 py-4">
              <div
                className={`h-3 animate-pulse rounded-md bg-hover ${
                  columnIndex === 0 ? "w-32" : "w-20"
                }`}
              />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
