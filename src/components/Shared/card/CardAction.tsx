"use client";

import { useState, useRef, useEffect } from "react";
import type { ReactNode } from "react";
import { LuEllipsisVertical } from "react-icons/lu";

interface CardActionItem {
  label: string;
  icon?: ReactNode;
  onClick: () => void;
  variant?: "default" | "danger";
}

interface CardActionProps {
  items: CardActionItem[];
  className?: string;
}

const CardAction = ({ items, className = "" }: CardActionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={menuRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Card actions"
        aria-expanded={isOpen}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted transition hover:bg-surface-secondary hover:text-text-primary"
      >
        <LuEllipsisVertical className="h-5 w-5" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 min-w-40 overflow-hidden rounded-xl border border-border bg-surface p-1 shadow-lg">
          {items.map((item, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setIsOpen(false);
                item.onClick();
              }}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${
                item.variant === "danger"
                  ? "text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                  : "text-text-primary hover:bg-surface-secondary"
              }`}
            >
              {item.icon && (
                <span className="flex h-4 w-4 items-center justify-center">
                  {item.icon}
                </span>
              )}

              <span className="text-sm"> {item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CardAction;
