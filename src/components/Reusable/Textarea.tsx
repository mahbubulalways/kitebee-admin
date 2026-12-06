"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import type {
  FieldValues,
  Path,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";

export type TextareaResize = "none" | "vertical" | "horizontal" | "both";

export interface TextareaProps<
  T extends FieldValues = FieldValues,
> extends Omit<
  React.ComponentPropsWithoutRef<"textarea">,
  "name" | "onChange" | "onBlur"
> {
  label?: string;
  error?: string;
  helperText?: string;
  showCount?: boolean;
  autoResize?: boolean;
  resize?: TextareaResize;
  containerClassName?: string;
  labelClassName?: string;

  name: Path<T>;
  register: UseFormRegister<T>;
  rules?: RegisterOptions<T, Path<T>>;

  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  onBlur?: React.FocusEventHandler<HTMLTextAreaElement>;
  ref?: React.Ref<HTMLTextAreaElement>;
}

const resizeClasses: Record<TextareaResize, string> = {
  none: "resize-none",
  vertical: "resize-y",
  horizontal: "resize-x",
  both: "resize",
};

function assignRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (!ref) return;

  if (typeof ref === "function") {
    ref(value);
  } else {
    ref.current = value;
  }
}

function resizeTextarea(el: HTMLTextAreaElement | null, autoResize: boolean) {
  if (!autoResize || !el) return;

  el.style.height = "auto";
  el.style.height = `${el.scrollHeight}px`;
}

export function Textarea<T extends FieldValues>({
  label,
  error,
  helperText,
  showCount = false,
  autoResize = false,
  resize = "vertical",
  rows = 4,
  maxLength,
  required,
  disabled,
  id,
  value,
  defaultValue,
  onChange,
  onBlur,
  className = "",
  containerClassName = "",
  labelClassName = "",
  name,
  register,
  rules,
  ref,
  ...props
}: TextareaProps<T>) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;

  const errorId = `${textareaId}-error`;
  const helperId = `${textareaId}-helper`;

  const innerRef = useRef<HTMLTextAreaElement | null>(null);

  const [uncontrolledLength, setUncontrolledLength] = useState(() =>
    typeof defaultValue === "string" ? defaultValue.length : 0,
  );

  const registration = register(name, rules);

  const currentLength =
    typeof value === "string" ? value.length : uncontrolledLength;

  useEffect(() => {
    resizeTextarea(innerRef.current, autoResize);
  }, [value, autoResize]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (value === undefined) {
      setUncontrolledLength(e.target.value.length);
    }

    resizeTextarea(e.target, autoResize);

    registration.onChange(e);
    onChange?.(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    registration.onBlur(e);
    onBlur?.(e);
  };

  const handleRef = (node: HTMLTextAreaElement | null) => {
    innerRef.current = node;
    registration.ref(node);
    assignRef(ref, node);
  };

  const describedBy = error ? errorId : helperText ? helperId : undefined;

  const resolvedResize = autoResize ? "none" : resize;

  return (
    <div
      className={["flex flex-col gap-1.5", containerClassName]
        .filter(Boolean)
        .join(" ")}
    >
      {label && (
        <label
          htmlFor={textareaId}
          className={[
            "text-sm font-medium text-text-secondary",
            disabled ? "opacity-60" : "",
            labelClassName,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {label}

          {required && (
            <span className="ml-0.5 text-danger" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <textarea
        {...props}
        ref={handleRef}
        name={registration.name}
        id={textareaId}
        rows={rows}
        maxLength={maxLength}
        disabled={disabled}
        required={required}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        onBlur={handleBlur}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        className={[
          "w-full rounded-lg border bg-surface px-3 py-2.5 text-sm text-text-primary placeholder:text-text-placeholder transition-colors duration-150",
          "focus:outline-none focus:ring-2",
          "disabled:cursor-not-allowed disabled:bg-hover disabled:text-text-muted",
          error
            ? "border-danger focus:border-danger focus:ring-danger/20"
            : "border-border hover:border-text-placeholder focus:border-brand-accent focus:ring-brand-accent/20",
          resizeClasses[resolvedResize],
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      />

      {(error || helperText || showCount) && (
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            {error ? (
              <p id={errorId} className="text-xs font-medium text-danger">
                {error}
              </p>
            ) : (
              helperText && (
                <p id={helperId} className="text-xs text-text-muted">
                  {helperText}
                </p>
              )
            )}
          </div>

          {showCount && (
            <span className="shrink-0 text-xs tabular-nums text-text-muted">
              {maxLength !== undefined
                ? `${currentLength}/${maxLength}`
                : currentLength}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default Textarea;
