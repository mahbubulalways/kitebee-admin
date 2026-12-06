import type { HTMLAttributes } from "react";

const CardDescription = ({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLParagraphElement>) => {
  return (
    <p className={`mt-1 text-sm text-text-muted ${className}`} {...props}>
      {children}
    </p>
  );
};

export default CardDescription;
