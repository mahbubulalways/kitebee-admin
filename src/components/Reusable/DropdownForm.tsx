"use client";

import React, { useState } from "react";
import {
  FieldValues,
  Path,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";
import { LuChevronDown, LuCheck } from "react-icons/lu";

export interface DropdownOption {
  label: string;
  value: string;
}

interface DropdownProps<T extends FieldValues> {
  name: Path<T>;
  register: UseFormRegister<T>;
  options: DropdownOption[];
  label?: string;
  placeholder?: string;
  error?: string;
  rules?: RegisterOptions<T, Path<T>>;
  disabled?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function DropdownForm<T extends FieldValues>({
  name,
  register,
  options,
  label,
  placeholder = "Select an option",
  error,
  rules,
  disabled = false,
  className = "",
  size = "md",
}: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState("");

  const sizeClasses = {
    sm: "h-9 text-xs",
    md: "h-11 text-sm",
    lg: "h-12 text-sm",
  };

  const { ref, onChange, onBlur, name: fieldName } = register(name, rules);

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={fieldName}
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <select
          id={fieldName}
          name={fieldName}
          ref={ref}
          onChange={(event) => {
            const selected = options.find(
              (option) => option.value === event.target.value,
            );

            setSelectedLabel(selected?.label ?? "");
            onChange(event);
            setIsOpen(false);
          }}
          onBlur={onBlur}
          disabled={disabled}
          className={`w-full appearance-none rounded-lg border bg-surface px-3.5 pr-10 text-text-primary outline-none transition-colors ${sizeClasses[size]} ${
            error
              ? "border-red-500 focus:border-red-500"
              : "border-border focus:border-brand-accent"
          } ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
        >
          <option value="">{placeholder}</option>

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <LuChevronDown
          size={17}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-muted"
        />
      </div>

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>
      )}
    </div>
  );
}
