"use client";

import React from "react";
import type {
  FieldValues,
  Path,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";

interface ToggleSwitchProps<T extends FieldValues = FieldValues> {
  name: Path<T>;
  register: UseFormRegister<T>;
  rules?: RegisterOptions<T, Path<T>>;
  label?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: {
    track: "h-5 w-9",
    thumb: "after:h-3.5 after:w-3.5",
    active: "peer-checked:after:translate-x-4",
  },
  md: {
    track: "h-6 w-11",
    thumb: "after:h-4 after:w-4",
    active: "peer-checked:after:translate-x-5",
  },
  lg: {
    track: "h-7 w-[52px]",
    thumb: "after:h-5 after:w-5",
    active: "peer-checked:after:translate-x-6",
  },
};

export default function ToggleSwitch<T extends FieldValues>({
  name,
  register,
  rules,
  label = "Toggle status",
  disabled = false,
  size = "md",
}: ToggleSwitchProps<T>) {
  const currentSize = sizes[size];

  const registration = register(name, rules);

  return (
    <label
      className={[
        "inline-flex items-center",
        disabled ? "cursor-not-allowed" : "cursor-pointer",
      ].join(" ")}
    >
      <input
        {...registration}
        type="checkbox"
        disabled={disabled}
        aria-label={label}
        className="peer sr-only"
      />

      <span
        className={[
          "relative inline-flex shrink-0 items-center rounded-full",
          "transition-all duration-300 ease-in-out",
          "bg-slate-300 dark:bg-slate-600",
          "peer-checked:bg-brand-accent",
          "peer-focus-visible:outline-none",
          "peer-focus-visible:ring-4 peer-focus-visible:ring-brand-accent/20",
          "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
          "after:absolute after:left-0.5 after:top-1/2",
          "after:-translate-y-1/2 after:rounded-full",
          "after:bg-white after:shadow-sm",
          "after:transition-transform after:duration-300",
          "after:ease-in-out",
          currentSize.track,
          currentSize.thumb,
          currentSize.active,
        ].join(" ")}
      />
    </label>
  );
}
