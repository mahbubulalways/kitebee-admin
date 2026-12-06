"use client";

import React from "react";
import { LuLoaderCircle } from "react-icons/lu";

export type ButtonVariant =
  | "primary"
  | "accent"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ComponentPropsWithRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-primary text-white hover:bg-brand-primary/90 active:bg-brand-primary/95 focus-visible:ring-brand-accent/40 shadow-sm",
  accent:
    "bg-brand-accent text-white hover:bg-accent-dark active:bg-accent-dark/90 focus-visible:ring-brand-accent/40 shadow-sm",
  secondary:
    "bg-hover text-text-primary hover:bg-border/70 active:bg-border focus-visible:ring-brand-accent/30",
  outline:
    "border border-border bg-surface text-text-primary hover:bg-hover active:bg-border/60 focus-visible:ring-brand-accent/30",
  ghost:
    "bg-transparent text-text-secondary hover:bg-hover hover:text-text-primary active:bg-border/60 focus-visible:ring-brand-accent/30",
  danger:
    "bg-danger text-white hover:bg-danger/90 active:bg-danger/95 focus-visible:ring-danger/40 shadow-sm",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-md",
  md: "h-10 px-4 text-sm gap-2 rounded-md",
  lg: "h-11 px-6 text-base gap-2.5 rounded-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  loadingText,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  type = "button",
  className = "",
  children,
  ref,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={[
        "inline-flex items-center justify-center font-medium transition-all duration-150",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "cursor-pointer select-none",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {isLoading ? (
        <LuLoaderCircle
          className="h-4 w-4 shrink-0 animate-spin"
          aria-hidden="true"
        />
      ) : (
        leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>
      )}

      <span>{isLoading && loadingText ? loadingText : children}</span>

      {!isLoading && rightIcon && (
        <span className="inline-flex shrink-0">{rightIcon}</span>
      )}
    </button>
  );
}

export default Button;
