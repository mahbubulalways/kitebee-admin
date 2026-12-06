"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { LuChevronDown } from "react-icons/lu";

export interface DropdownActionItem {
  type?: "item";
  id?: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  description?: string;
  disabled?: boolean;
  danger?: boolean;
  href?: string;
  onClick?: () => void;
}

export interface DropdownDividerItem {
  type: "divider";
  id?: string;
}

export type DropdownItem = DropdownActionItem | DropdownDividerItem;

export interface DropdownProps {
  items: DropdownItem[];
  trigger?: React.ReactNode;
  label?: string;
  align?: "left" | "right";
  widthClassName?: string;
  closeOnSelect?: boolean;
  disabled?: boolean;
  className?: string;
  menuClassName?: string;
}

export function Dropdown({
  items,
  trigger,
  label = "Options",
  align = "left",
  widthClassName = "w-56",
  closeOnSelect = true,
  disabled = false,
  className = "",
  menuClassName = "",
}: DropdownProps) {
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const toggleMenu = () => {
    if (disabled) return;
    setIsOpen((prev) => !prev);
  };

  const handleItemAction = (item: DropdownActionItem) => {
    if (item.disabled) return;
    item.onClick?.();
    if (closeOnSelect) {
      setIsOpen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={["relative inline-block text-left", className]
        .filter(Boolean)
        .join(" ")}
    >
      {trigger ? (
        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-expanded={isOpen}
          aria-haspopup="menu"
          aria-controls={menuId}
          aria-disabled={disabled || undefined}
          onClick={toggleMenu}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleMenu();
            }
          }}
          className={
            disabled ? "pointer-events-none opacity-50" : "cursor-pointer"
          }
        >
          {trigger}
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          aria-expanded={isOpen}
          aria-haspopup="menu"
          aria-controls={menuId}
          onClick={toggleMenu}
          className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-border bg-surface px-3.5 text-sm font-medium text-text-primary transition-colors hover:bg-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/30 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>{label}</span>
          <LuChevronDown
            className={[
              "h-4 w-4 text-text-muted transition-transform duration-150",
              isOpen ? "rotate-180 text-brand-accent" : "",
            ].join(" ")}
            aria-hidden="true"
          />
        </button>
      )}

      {isOpen && (
        <div
          id={menuId}
          role="menu"
          className={[
            "absolute z-50 mt-1.5 overflow-hidden rounded-xl border border-border bg-surface p-1 shadow-lg",
            align === "right" ? "right-0" : "left-0",
            widthClassName,
            menuClassName,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {items.map((item, idx) => {
            if (item.type === "divider") {
              return (
                <div
                  key={item.id ?? `divider-${idx}`}
                  role="separator"
                  className="my-1 h-px bg-border"
                />
              );
            }

            const itemClasses = [
              "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
              item.disabled
                ? "cursor-not-allowed opacity-40"
                : item.danger
                  ? "cursor-pointer text-danger hover:bg-danger/10"
                  : "cursor-pointer text-text-secondary hover:bg-hover hover:text-text-primary",
            ].join(" ");

            const content = (
              <>
                <span className="flex min-w-0 items-center gap-2.5">
                  {item.icon && (
                    <span className="inline-flex shrink-0">{item.icon}</span>
                  )}
                  <span className="min-w-0">
                    <span className="block truncate font-medium">
                      {item.label}
                    </span>
                    {item.description && (
                      <span className="block truncate text-xs text-text-muted">
                        {item.description}
                      </span>
                    )}
                  </span>
                </span>

                {item.shortcut && (
                  <span className="shrink-0 text-xs text-text-muted">
                    {item.shortcut}
                  </span>
                )}
              </>
            );

            if (item.href && !item.disabled) {
              return (
                <a
                  key={item.id ?? `${item.label}-${idx}`}
                  href={item.href}
                  role="menuitem"
                  onClick={() => handleItemAction(item)}
                  className={itemClasses}
                >
                  {content}
                </a>
              );
            }

            return (
              <button
                key={item.id ?? `${item.label}-${idx}`}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => handleItemAction(item)}
                className={itemClasses}
              >
                {content}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Dropdown;
