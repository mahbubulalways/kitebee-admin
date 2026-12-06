"use client";

import React, { useId, useState } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";
import type {
  FieldValues,
  FieldError,
  RegisterOptions,
  UseFormRegister,
  Path,
} from "react-hook-form";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps<T extends FieldValues = FieldValues> extends Omit<
  React.ComponentPropsWithoutRef<"input">,
  "size" | "name"
> {
  label?: string;
  error?: FieldError;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  size?: InputSize;
  showPasswordToggle?: boolean;
  containerClassName?: string;
  labelClassName?: string;

  name: Path<T>;
  register: UseFormRegister<T>;
  rules?: RegisterOptions<T, Path<T>>;
}

const sizeClasses: Record<InputSize, string> = {
  sm: "h-8 px-2.5 text-xs rounded-md",
  md: "h-10 px-3 text-sm rounded-lg",
  lg: "h-12 px-4 text-base rounded-xl",
};

const joinClasses = (...classes: unknown[]): string =>
  classes
    .filter(
      (value): value is string => typeof value === "string" && value.length > 0,
    )
    .join(" ");

export function Input<T extends FieldValues>({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  size = "md",
  type = "text",
  showPasswordToggle = true,
  required,
  disabled,
  id,
  className,
  containerClassName,
  labelClassName,
  name,
  register,
  rules,
  ...props
}: InputProps<T>) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const hasPasswordToggle = isPassword && showPasswordToggle;

  const resolvedType = hasPasswordToggle && showPassword ? "text" : type;

  const describedBy =
    [error && errorId, helperText && helperId].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className={joinClasses("flex flex-col gap-1.5", containerClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className={joinClasses(
            "text-sm font-medium text-text-secondary",
            disabled && "opacity-60",
            labelClassName,
          )}
        >
          {label}
          {required && (
            <span className="ml-0.5 text-danger" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span
            className="pointer-events-none absolute left-3 inline-flex items-center text-text-muted"
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        )}

        <input
          {...register(name, rules)}
          {...props}
          id={inputId}
          type={resolvedType}
          step={type === "number" ? "any" : props.step}
          disabled={disabled}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={joinClasses(
            "w-full border bg-surface text-text-primary placeholder:text-text-placeholder",
            "transition-colors duration-150",
            "focus:outline-none focus:ring-2",
            "disabled:cursor-not-allowed disabled:bg-hover disabled:text-text-muted",
            error
              ? "border-danger focus:border-danger focus:ring-danger/20"
              : "border-border hover:border-text-placeholder focus:border-brand-accent focus:ring-brand-accent/20",
            sizeClasses[size],
            leftIcon && "pl-9",
            (hasPasswordToggle || rightIcon) && "pr-9",
            className,
          )}
        />

        {hasPasswordToggle ? (
          <button
            type="button"
            tabIndex={-1}
            disabled={disabled}
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className={joinClasses(
              "absolute right-2.5 inline-flex items-center justify-center rounded p-1",
              "text-text-muted transition-colors",
              "hover:bg-hover hover:text-text-primary",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/40",
              "disabled:pointer-events-none disabled:cursor-not-allowed",
            )}
          >
            {showPassword ? (
              <LuEyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <LuEye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        ) : (
          rightIcon && (
            <span
              className="pointer-events-none absolute right-3 inline-flex items-center text-text-muted"
              aria-hidden="true"
            >
              {rightIcon}
            </span>
          )
        )}
      </div>

      {error ? (
        <p id={errorId} className="text-xs font-medium text-danger">
          {error.message}
        </p>
      ) : (
        helperText && (
          <p id={helperId} className="text-xs text-text-muted">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}

export default Input;
