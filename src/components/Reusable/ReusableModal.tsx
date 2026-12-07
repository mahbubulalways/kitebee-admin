"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { LuX, LuLayers3 } from "react-icons/lu";

interface ReusableModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  closeOnOverlay?: boolean;
  showCloseButton?: boolean;
  hasError?: boolean;
}

const modalSizes = {
  sm: "max-w-md",
  md: "max-w-xl",
  lg: "max-w-3xl",
  xl: "max-w-5xl",
};

export default function ReusableModal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  hasError = false,
  closeOnOverlay = true,
  showCloseButton = true,
}: ReusableModalProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !hasError) return;

    contentRef.current?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [isOpen, hasError]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="
        fixed inset-0 z-[100]
        flex items-center justify-center
        overflow-y-auto
        bg-slate-950/55
        p-4 sm:p-6
        backdrop-blur-[3px]
        animate-in fade-in duration-200
      "
      // onMouseDown={(event) => {
      //   if (closeOnOverlay && event.target === event.currentTarget) {
      //     onClose();
      //   }
      // }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reusable-modal-title"
        className={[
          "relative my-auto flex w-full flex-col",
          "max-h-[90vh] overflow-hidden",
          "rounded-xl",
          "border border-border",
          "bg-surface",
          "shadow-[0_24px_80px_rgba(0,0,0,0.20)]",
          "animate-in zoom-in-[0.98] duration-200",
          modalSizes[size],
        ].join(" ")}
      >
        {/* Header */}
        <div
          className="
          flex shrink-0 items-start justify-between
          gap-5 border-b border-border
          px-6 py-2 bg-
        "
        >
          <div className="flex min-w-0 items-start gap-3.5">
            <div
              className="
              mt-0.5 flex h-12 w-12 shrink-0
              items-center justify-center
              rounded-lg
              bg-brand-primary/10
              text-brand-primary
            "
            >
              <LuLayers3 className="h-[22px] w-[22px]" />
            </div>

            <div className="min-w-0">
              <h2
                id="reusable-modal-title"
                className="
                  text-lg font-semibold
                  tracking-tight
                  text-text-primary
                "
              >
                {title}
              </h2>

              {description && (
                <p
                  className="
                  max-w-xl
                  text-sm leading-6
                  text-text-muted
                "
                >
                  {description}
                </p>
              )}
            </div>
          </div>

          {showCloseButton && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="
                flex h-8 w-8 shrink-0
                items-center justify-center
                rounded-lg
                text-text-muted
                transition-colors duration-150
                hover:bg-surface-secondary
                hover:text-text-primary
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-brand-accent
                cursor-pointer
              "
            >
              <LuX className="h-6 w-6" />
            </button>
          )}
        </div>

        {/* Content */}
        <div
          ref={contentRef}
          className="
          min-h-0 flex-1 overflow-y-auto
          px-6 py-6
          sm:px-7 sm:py-7
        "
        >
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div
            className="
           grid grid-cols-2 gap-2
            border-t border-border
            bg-surface
            px-2 py-2
          "
          >
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
