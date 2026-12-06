import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outlined" | "elevated" | "flat";
}

const variants = {
  default: "border border-border bg-surface shadow-sm",
  outlined: "border border-border bg-transparent",
  elevated: "border border-border bg-surface shadow-md",
  flat: "border border-transparent bg-surface-secondary",
};

const Card = ({
  children,
  variant = "default",
  className = "",
  ...props
}: CardProps) => {
  return (
    <div
      className={`overflow-hidden rounded-xl ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
