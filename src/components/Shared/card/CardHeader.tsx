import type { HTMLAttributes } from "react";

const CardHeader = ({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={`flex items-start justify-between gap-3 p-5 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default CardHeader;
