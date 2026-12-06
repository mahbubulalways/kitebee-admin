"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { LuCheck, LuChevronDown, LuSearch, LuX } from "react-icons/lu";

export type SelectSize = "sm" | "md" | "lg";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  description?: string;
  icon?: React.ReactNode;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  name?: string;
  id?: string;
  label?: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  required?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  clearable?: boolean;
  emptyText?: string;
  size?: SelectSize;
  className?: string;
  containerClassName?: string;
  labelClassName?: string;
}

const sizeClasses: Record<SelectSize, string> = {
  sm: "min-h-8 text-xs px-2.5 py-1 rounded-md",
  md: "min-h-10 text-sm px-3 py-2 rounded-lg",
  lg: "min-h-12 text-base px-4 py-2.5 rounded-xl",
};

export function Select({
  options,
  value,
  defaultValue = "",
  onChange,
  onBlur,
  name,
  id,
  label,
  placeholder = "Select an option",
  error,
  helperText,
  disabled = false,
  required = false,
  searchable = false,
  searchPlaceholder = "Search...",
  clearable = false,
  emptyText = "No options found",
  size = "md",
  className = "",
  containerClassName = "",
  labelClassName = "",
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const listboxId = `${selectId}-listbox`;
  const errorId = `${selectId}-error`;
  const helperId = `${selectId}-helper`;

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const isControlled = value !== undefined;
  const selectedValue = isControlled ? value : internalValue;

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === selectedValue),
    [options, selectedValue]
  );

  const filteredOptions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(query) ||
        opt.description?.toLowerCase().includes(query)
    );
  }, [options, searchQuery]);

  const closeMenu = () => {
    setIsOpen(false);
    setSearchQuery("");
    setHighlightedIndex(-1);
    onBlur?.();
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  });

  useEffect(() => {
    if (isOpen && searchable) {
      searchInputRef.current?.focus();
    }
  }, [isOpen, searchable]);

  const commitValue = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onChange?.(nextValue);
    closeMenu();
  };

  const handleToggle = () => {
    if (disabled) return;
    if (isOpen) {
      closeMenu();
    } else {
      setIsOpen(true);
      const selectedIdx = options.findIndex(
        (opt) => opt.value === selectedValue && !opt.disabled
      );
      setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : 0);
    }
  };

  const moveHighlight = (direction: 1 | -1) => {
    if (filteredOptions.length === 0) return;
    let next = highlightedIndex;
    for (let i = 0; i < filteredOptions.length; i += 1) {
      next = (next + direction + filteredOptions.length) % filteredOptions.length;
      if (!filteredOptions[next]?.disabled) {
        setHighlightedIndex(next);
        break;
      }
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;

    switch (event.key) {
      case "Enter":
        event.preventDefault();
        if (!isOpen) {
          handleToggle();
        } else if (
          highlightedIndex >= 0 &&
          filteredOptions[highlightedIndex] &&
          !filteredOptions[highlightedIndex].disabled
        ) {
          commitValue(filteredOptions[highlightedIndex].value);
        }
        break;
      case " ":
        if (!isOpen) {
          event.preventDefault();
          handleToggle();
        }
        break;
      case "ArrowDown":
        event.preventDefault();
        if (!isOpen) {
          handleToggle();
        } else {
          moveHighlight(1);
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!isOpen) {
          handleToggle();
        } else {
          moveHighlight(-1);
        }
        break;
      case "Escape":
        if (isOpen) {
          event.preventDefault();
          closeMenu();
        }
        break;
      default:
        break;
    }
  };

  const handleClear = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (disabled) return;
    if (!isControlled) {
      setInternalValue("");
    }
    onChange?.("");
  };

  const describedBy = error ? errorId : helperText ? helperId : undefined;

  return (
    <div
      ref={containerRef}
      className={["relative flex flex-col gap-1.5", containerClassName]
        .filter(Boolean)
        .join(" ")}
    >
      {label && (
        <label
          htmlFor={selectId}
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

      {name && <input type="hidden" name={name} value={selectedValue} />}

      <button
        id={selectId}
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy}
        disabled={disabled}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={[
          "flex w-full cursor-pointer items-center justify-between gap-2 border bg-surface text-left transition-colors duration-150",
          "focus:outline-none focus:ring-2",
          "disabled:cursor-not-allowed disabled:bg-hover disabled:text-text-muted",
          error
            ? "border-danger focus:border-danger focus:ring-danger/20"
            : isOpen
              ? "border-brand-accent ring-2 ring-brand-accent/20"
              : "border-border hover:border-text-placeholder focus:border-brand-accent focus:ring-brand-accent/20",
          sizeClasses[size],
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <span className="flex min-w-0 flex-1 items-center gap-2 truncate">
          {selectedOption?.icon && (
            <span className="inline-flex shrink-0">{selectedOption.icon}</span>
          )}
          <span
            className={[
              "truncate",
              selectedOption ? "text-text-primary" : "text-text-placeholder",
            ].join(" ")}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>

        <span className="flex shrink-0 items-center gap-1">
          {clearable && selectedValue && !disabled && (
            <span
              role="button"
              tabIndex={-1}
              aria-label="Clear selection"
              onClick={handleClear}
              className="rounded p-0.5 text-text-muted hover:bg-hover hover:text-text-primary"
            >
              <LuX className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          )}
          <LuChevronDown
            className={[
              "h-4 w-4 text-text-muted transition-transform duration-150",
              isOpen ? "rotate-180 text-brand-accent" : "",
            ].join(" ")}
            aria-hidden="true"
          />
        </span>
      </button>

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          className="absolute top-full z-50 mt-1.5 w-full overflow-hidden rounded-lg border border-border bg-surface shadow-lg"
        >
          {searchable && (
            <div className="border-b border-border p-2">
              <div className="relative flex items-center">
                <LuSearch
                  className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-text-muted"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setHighlightedIndex(0);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder={searchPlaceholder}
                  className="w-full rounded-md border border-border bg-background py-1.5 pl-8 pr-2.5 text-xs text-text-primary placeholder:text-text-placeholder focus:border-brand-accent focus:outline-none"
                />
              </div>
            </div>
          )}

          <ul className="max-h-60 overflow-y-auto py-1">
            {filteredOptions.length === 0 ? (
              <li className="px-3 py-2 text-center text-xs text-text-muted">
                {emptyText}
              </li>
            ) : (
              filteredOptions.map((option, index) => {
                const isSelected = option.value === selectedValue;
                const isHighlighted = index === highlightedIndex;

                return (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={option.disabled || undefined}
                    onMouseEnter={() => {
                      if (!option.disabled) setHighlightedIndex(index);
                    }}
                    onClick={() => {
                      if (!option.disabled) commitValue(option.value);
                    }}
                    className={[
                      "flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-sm transition-colors",
                      option.disabled
                        ? "cursor-not-allowed opacity-40"
                        : isSelected
                          ? "bg-accent-light/50 font-medium text-accent-dark"
                          : isHighlighted
                            ? "bg-hover text-text-primary"
                            : "text-text-secondary hover:bg-hover hover:text-text-primary",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      {option.icon && (
                        <span className="inline-flex shrink-0">{option.icon}</span>
                      )}
                      <span className="min-w-0">
                        <span className="block truncate">{option.label}</span>
                        {option.description && (
                          <span className="block truncate text-xs text-text-muted">
                            {option.description}
                          </span>
                        )}
                      </span>
                    </span>

                    {isSelected && (
                      <LuCheck
                        className="h-4 w-4 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}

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
  );
}

export default Select;
