import type { HTMLAttributes } from "react";

const CardTitle = ({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLHeadingElement>) => {
  return (
    <h3
      className={`text-base font-semibold text-text-primary ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
};

export default CardTitle;
