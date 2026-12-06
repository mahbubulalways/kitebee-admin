"use client";

import React from "react";

export interface DashboardMainProps {
  children: React.ReactNode;
  heading?: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function DashboardMain({
  children,
  heading,
  description,
  actions,
  className = "",
}: DashboardMainProps) {
  return (
    <main className={["min-w-0 flex-1 overflow-y-auto bg-background", className].filter(Boolean).join(" ")}>
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {(heading || description || actions) && (
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              {heading && (
                <h1 className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
                  {heading}
                </h1>
              )}
              {description && (
                <p className="mt-1 text-sm text-text-muted">{description}</p>
              )}
            </div>

            {actions && (
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {actions}
              </div>
            )}
          </div>
        )}

        {children}
      </div>
    </main>
  );
}

export default DashboardMain;
