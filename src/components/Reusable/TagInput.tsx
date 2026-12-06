"use client";

import { useEffect, useRef, useState } from "react";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  RegisterOptions,
} from "react-hook-form";
import { LuX, LuChevronDown } from "react-icons/lu";

export interface TagOption {
  label: string;
  value: string;
}

interface TagInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  options: TagOption[];
  label?: string;
  placeholder?: string;
  error?: string;
  rules?: RegisterOptions<T, Path<T>>;
  required?: boolean;
  disabled?: boolean;
}

export default function TagInput<T extends FieldValues>({
  name,
  control,
  options,
  label,
  placeholder = "Select items...",
  error,
  rules,
  required = false,
  disabled = false,
}: TagInputProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full">
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-text-primary">
          {label}
          {required && <span className="ml-1 text-danger">*</span>}
        </label>
      )}

      <Controller
        name={name}
        control={control}
        rules={{ ...rules }}
        render={({ field }) => {
          const selectedValues: string[] = Array.isArray(field.value)
            ? field.value
            : [];

          const selectedOptions = options.filter((option) =>
            selectedValues.includes(option.value),
          );

          const availableOptions = options.filter(
            (option) => !selectedValues.includes(option.value),
          );

          const addTag = (value: string) => {
            if (selectedValues.includes(value)) return;

            field.onChange([...selectedValues, value]);
          };

          const removeTag = (value: string) => {
            field.onChange(selectedValues.filter((item) => item !== value));
          };

          return (
            <div ref={containerRef} className="relative">
              <div
                className={`relative min-h-11 rounded-lg border bg-surface p-2 transition-colors ${
                  error
                    ? "border-red-500"
                    : isOpen
                      ? "border-brand-accent"
                      : "border-border"
                } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  {selectedOptions.map((option) => (
                    <span
                      key={option.value}
                      className="inline-flex items-center gap-1.5 rounded-md bg-brand-accent/10 px-2.5 py-1 text-xs font-medium text-brand-accent"
                    >
                      {option.label}

                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => removeTag(option.value)}
                        className="rounded-full transition-colors hover:text-danger disabled:cursor-not-allowed"
                        aria-label={`Remove ${option.label}`}
                      >
                        <LuX size={13} />
                      </button>
                    </span>
                  ))}

                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => setIsOpen((prev) => !prev)}
                    onBlur={field.onBlur}
                    className="flex min-h-7 flex-1 items-center justify-between gap-2 text-left text-sm text-text-muted outline-none"
                  >
                    <span>
                      {selectedOptions.length === 0
                        ? placeholder
                        : "Add more..."}
                    </span>

                    <LuChevronDown
                      size={16}
                      className={`shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {isOpen && !disabled && (
                  <div className="absolute left-0 top-full z-50 mt-2 max-h-52 w-full overflow-y-auto rounded-xl border border-border bg-surface p-1.5 shadow-lg">
                    {availableOptions.length > 0 ? (
                      availableOptions.map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => addTag(option.value)}
                          className="flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
                        >
                          {option.label}
                        </button>
                      ))
                    ) : (
                      <p className="px-3 py-3 text-center text-xs text-text-muted">
                        All options selected
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        }}
      />

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>
      )}
    </div>
  );
}
