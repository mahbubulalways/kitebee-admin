import type { HTMLAttributes } from "react";

const CardFooter = ({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={`flex items-center justify-between gap-3 border-t border-border p-5 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default CardFooter;
