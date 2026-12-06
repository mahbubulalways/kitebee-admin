"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { LuEllipsisVertical } from "react-icons/lu";

interface TableAction {
  label: string;
  icon?: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  variant?: "default" | "danger";
  disabled?: boolean;
}

interface ActionMenuProps {
  actions: TableAction[];
  trigger?: ReactNode;
  align?: "left" | "right";
}

interface MenuPosition {
  top: number;
  left: number;
}

const MENU_EVENT = "table-action-menu-open";

const MENU_WIDTH = 192;
const MENU_GAP = 8;
const VIEWPORT_PADDING = 12;

export default function TableActionMenu({
  actions,
  trigger,
  align = "right",
}: ActionMenuProps) {
  const menuId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<MenuPosition | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Toggle menu
  const handleToggle = () => {
    if (isOpen) {
      setIsOpen(false);
      return;
    }

    document.dispatchEvent(
      new CustomEvent(MENU_EVENT, {
        detail: menuId,
      }),
    );

    setPosition(null);
    setIsOpen(true);
  };

  // Position menu after rendering
  useLayoutEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      const triggerElement = triggerRef.current;
      const menuElement = menuRef.current;

      if (!triggerElement || !menuElement) return;

      const triggerRect = triggerElement.getBoundingClientRect();
      const menuRect = menuElement.getBoundingClientRect();

      const menuHeight = menuRect.height;

      const spaceBelow = window.innerHeight - triggerRect.bottom;
      const spaceAbove = triggerRect.top;

      const shouldOpenUpward =
        spaceBelow < menuHeight + MENU_GAP &&
        spaceAbove >= menuHeight + MENU_GAP;

      let top = shouldOpenUpward
        ? triggerRect.top - menuHeight - MENU_GAP
        : triggerRect.bottom + MENU_GAP;

      let left =
        align === "right" ? triggerRect.right - MENU_WIDTH : triggerRect.left;

      // Viewport boundaries
      left = Math.max(
        VIEWPORT_PADDING,
        Math.min(left, window.innerWidth - MENU_WIDTH - VIEWPORT_PADDING),
      );

      top = Math.max(
        VIEWPORT_PADDING,
        Math.min(top, window.innerHeight - menuHeight - VIEWPORT_PADDING),
      );

      setPosition({ top, left });
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("resize", updatePosition);
    };
  }, [isOpen, align, actions.length]);

  // Outside click, other menus and Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        !menuRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    const handleOtherMenu = (event: Event) => {
      const customEvent = event as CustomEvent<string>;

      if (customEvent.detail !== menuId) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleScroll = () => {
      setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener(MENU_EVENT, handleOtherMenu);
    document.addEventListener("keydown", handleEscape);

    window.addEventListener("scroll", handleScroll, true);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener(MENU_EVENT, handleOtherMenu);
      document.removeEventListener("keydown", handleEscape);

      window.removeEventListener("scroll", handleScroll, true);
    };
  }, [isOpen, menuId]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  const itemClass = (variant: TableAction["variant"] = "default") => `
    flex w-full items-center gap-3 py-3 text-left text-sm
    transition-colors hover:opacity-70
    ${variant === "danger" ? "text-danger" : "text-text-primary"}
  `;

  return (
    <>
      {/* Trigger */}
      <div className="flex w-full justify-center">
        <button
          ref={triggerRef}
          type="button"
          aria-label="Open actions menu"
          aria-haspopup="menu"
          aria-expanded={isOpen}
          onClick={handleToggle}
          className="
            flex h-8 w-8 cursor-pointer items-center justify-center
            rounded-lg text-text-secondary transition-colors
            hover:bg-hover hover:text-text-primary
          "
        >
          {trigger ?? <LuEllipsisVertical size={19} />}
        </button>
      </div>

      {/* Dropdown */}
      {isOpen &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{
              position: "fixed",
              top: position?.top ?? 0,
              left: position?.left ?? 0,
              width: MENU_WIDTH,
              visibility: position ? "visible" : "hidden",
              zIndex: 99999,
            }}
            className="
              max-h-[calc(100vh-24px)]
              overflow-y-auto
              rounded-xl border border-border
              bg-surface px-3 shadow-lg
            "
          >
            {actions.map((action, index) => {
              const content = (
                <>
                  {action.icon}
                  <span>{action.label}</span>
                </>
              );

              return (
                <div key={`${action.label}-${index}`}>
                  {action.href ? (
                    action.external ? (
                      <a
                        href={action.disabled ? undefined : action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        role="menuitem"
                        aria-disabled={action.disabled}
                        tabIndex={action.disabled ? -1 : 0}
                        onClick={(event) => {
                          if (action.disabled) {
                            event.preventDefault();
                            return;
                          }

                          closeMenu();
                          action.onClick?.();
                        }}
                        className={`
                          ${itemClass(action.variant)}
                          ${action.disabled ? "pointer-events-none opacity-40" : ""}
                        `}
                      >
                        {content}
                      </a>
                    ) : (
                      <Link
                        href={action.disabled ? "#" : action.href}
                        role="menuitem"
                        aria-disabled={action.disabled}
                        tabIndex={action.disabled ? -1 : 0}
                        onClick={(event) => {
                          if (action.disabled) {
                            event.preventDefault();
                            return;
                          }

                          closeMenu();
                          action.onClick?.();
                        }}
                        className={`
                          ${itemClass(action.variant)}
                          ${action.disabled ? "pointer-events-none opacity-40" : ""}
                        `}
                      >
                        {content}
                      </Link>
                    )
                  ) : (
                    <button
                      type="button"
                      role="menuitem"
                      disabled={action.disabled}
                      onClick={() => {
                        closeMenu();
                        action.onClick?.();
                      }}
                      className={`
                        ${itemClass(action.variant)}
                        cursor-pointer
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                      `}
                    >
                      {content}
                    </button>
                  )}

                  {index !== actions.length - 1 && (
                    <div className="border-b border-border" />
                  )}
                </div>
              );
            })}
          </div>,
          document.body,
        )}
    </>
  );
}
