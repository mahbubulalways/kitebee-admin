"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LuBriefcaseBusiness,
  LuBuilding2,
  LuChartBar,
  LuChevronRight,
  LuCrown,
  LuFileText,
  LuGauge,
  LuKeyRound,
  LuLayoutDashboard,
  LuLifeBuoy,
  LuReceipt,
  LuSettings,
  LuShield,
  LuShieldCheck,
  LuSlidersHorizontal,
  LuUsers,
  LuWallet,
  LuX,
} from "react-icons/lu";

import ThemeToggle from "@/components/Reusable/ThemeToggle";
import type { NavItem, NavSection } from "./types";

export const defaultNavSections: NavSection[] = [
  {
    title: "Overview",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        href: "/dashboard",
        icon: <LuLayoutDashboard />,
      },
      {
        id: "analytics",
        label: "Analytics & Metrics",
        icon: <LuChartBar />,
        children: [
          {
            id: "revenue-mrr",
            label: "Revenue & MRR",
            href: "/dashboard/analytics/revenue",
          },
          {
            id: "usage-telemetry",
            label: "Usage Telemetry",
            href: "/dashboard/analytics/usage",
          },
        ],
      },
    ],
  },
  {
    title: "Multi-Tenant Setup",
    items: [
      {
        id: "rbac-setup",
        label: "Access & Setup Flow",
        icon: <LuShield />,
        badge: "3 Steps",
        children: [
          {
            id: "business-types",
            label: "1. Business Types",
            href: "/dashboard/business-types",
            icon: <LuBriefcaseBusiness />,
          },
          {
            id: "roles",
            label: "2. Roles",
            href: "/dashboard/roles",
            icon: <LuShieldCheck />,
          },
          {
            id: "permissions",
            label: "3. Permissions",
            href: "/dashboard/permissions",
            icon: <LuKeyRound />,
          },
        ],
      },
      {
        id: "tenants",
        label: "Tenants & Workspaces",
        icon: <LuBuilding2 />,
        badge: "128",
        children: [
          {
            id: "all-tenants",
            label: "All Organizations",
            href: "/dashboard/tenants",
          },
          {
            id: "trial-tenants",
            label: "Active Trials",
            href: "/dashboard/tenants/trials",
            badge: "14",
          },
        ],
      },
      {
        id: "plans",
        label: "Plans & Subscriptions",
        icon: <LuCrown />,
        children: [
          {
            id: "subscription-tiers",
            label: "Pricing Tiers",
            href: "/dashboard/plans/tiers",
          },
          {
            id: "feature-flags",
            label: "Feature Flags",
            href: "/dashboard/plans/features",
            icon: <LuSlidersHorizontal />,
          },
          {
            id: "usage-quotas",
            label: "API Quotas",
            href: "/dashboard/plans/quotas",
            icon: <LuGauge />,
          },
        ],
      },
      {
        id: "billing",
        label: "Billing & Finance",
        icon: <LuWallet />,
        children: [
          {
            id: "invoices",
            label: "Invoices",
            href: "/dashboard/billing/invoices",
            icon: <LuReceipt />,
          },
          {
            id: "payouts",
            label: "Payouts & Tax",
            href: "/dashboard/billing/payouts",
            icon: <LuFileText />,
          },
        ],
      },
      {
        id: "users",
        label: "Admin Users",
        href: "/dashboard/users/admins",
        icon: <LuUsers />,
      },
    ],
  },
  {
    title: "Platform & Ops",
    items: [
      {
        id: "support",
        label: "Support Tickets",
        href: "/dashboard/support",
        icon: <LuLifeBuoy />,
        badge: 8,
      },
      {
        id: "settings",
        label: "System Settings",
        icon: <LuSettings />,
        children: [
          {
            id: "general-settings",
            label: "General Config",
            href: "/dashboard/settings/general",
          },
          {
            id: "api-keys",
            label: "API Keys & Webhooks",
            href: "/dashboard/settings/api-keys",
            icon: <LuKeyRound />,
          },
        ],
      },
    ],
  },
];

function isItemActive(item: NavItem, currentPath?: string | null): boolean {
  if (!currentPath || !item.href) return false;

  if (item.href === "/dashboard") {
    return currentPath === "/dashboard";
  }

  return currentPath === item.href || currentPath.startsWith(`${item.href}/`);
}

function hasActiveDescendant(
  item: NavItem,
  currentPath?: string | null,
): boolean {
  if (isItemActive(item, currentPath)) return true;

  return Boolean(
    item.children?.some((child) => hasActiveDescendant(child, currentPath)),
  );
}

function collectExpandedIds(
  sections: NavSection[],
  currentPath?: string | null,
): Record<string, boolean> {
  const expanded: Record<string, boolean> = {};

  const walk = (items: NavItem[]) => {
    items.forEach((item) => {
      if (item.children?.length) {
        if (hasActiveDescendant(item, currentPath)) {
          expanded[item.id] = true;
        }

        walk(item.children);
      }
    });
  };

  sections.forEach((section) => walk(section.items));

  return expanded;
}

export interface DashboardSidebarProps {
  brandName?: string;
  brandSubtitle?: string;
  sections?: NavSection[];
  activeHref?: string;
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate?: (item: NavItem) => void;
}

export function DashboardSidebar({
  brandName = "KiteBee",
  brandSubtitle = "SaaS Admin Panel",
  sections = defaultNavSections,
  activeHref,
  isDesktopOpen,
  isMobileOpen,
  onCloseMobile,
  onNavigate,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const currentPath = activeHref ?? pathname;

  const defaultExpanded = useMemo(
    () => collectExpandedIds(sections, currentPath),
    [sections, currentPath],
  );

  const [expandedIds, setExpandedIds] =
    useState<Record<string, boolean>>(defaultExpanded);

  useEffect(() => {
    setExpandedIds((previous) => ({
      ...previous,
      ...defaultExpanded,
    }));
  }, [defaultExpanded]);

  const toggleExpand = (id: string) => {
    setExpandedIds((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  };

  const renderNavItem = (
    item: NavItem,
    isMobile: boolean,
    depth = 0,
  ): React.ReactNode => {
    const hasChildren = Boolean(item.children?.length);
    const active = isItemActive(item, currentPath);
    const descendantActive = hasActiveDescendant(item, currentPath);
    const isExpanded = Boolean(expandedIds[item.id]);

    const iconClass = "h-[17px] w-[17px] shrink-0";

    if (hasChildren) {
      return (
        <li key={item.id}>
          <button
            type="button"
            aria-expanded={isExpanded}
            onClick={() => toggleExpand(item.id)}
            className={[
              "group flex w-full items-center justify-between gap-2",
              "rounded-xl px-3 py-[10px] text-left text-[13px] font-medium",
              "transition-colors duration-200",
              descendantActive
                ? "bg-accent-light text-accent-dark"
                : "text-text-secondary hover:bg-hover hover:text-text-primary",
            ].join(" ")}
          >
            <span className="flex min-w-0 items-center gap-3">
              {item.icon ? (
                <span
                  className={[
                    "flex shrink-0 items-center justify-center transition-colors",
                    iconClass,
                    descendantActive
                      ? "text-brand-accent"
                      : "text-text-muted group-hover:text-brand-accent",
                  ].join(" ")}
                >
                  {item.icon}
                </span>
              ) : (
                <span
                  className={[
                    "h-1.5 w-1.5 shrink-0 rounded-full",
                    descendantActive
                      ? "bg-brand-accent"
                      : "bg-text-placeholder",
                  ].join(" ")}
                />
              )}

              <span className="truncate">{item.label}</span>
            </span>

            <span className="flex shrink-0 items-center gap-2">
              {item.badge !== undefined && (
                <span className="rounded-md bg-hover px-1.5 py-0.5 text-[10px] font-semibold text-text-muted">
                  {item.badge}
                </span>
              )}

              <LuChevronRight
                className={[
                  "h-3.5 w-3.5 text-text-muted transition-transform duration-200",
                  isExpanded ? "rotate-90 text-brand-accent" : "",
                ].join(" ")}
              />
            </span>
          </button>

          <div
            className={[
              "grid transition-[grid-template-rows,opacity] duration-200 ease-in-out",
              isExpanded
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0",
            ].join(" ")}
          >
            <div className="overflow-hidden">
              <ul className="ml-[22px] mt-1 space-y-0.5 border-l border-border py-1 pl-3">
                {item.children?.map((child) =>
                  renderNavItem(child, isMobile, depth + 1),
                )}
              </ul>
            </div>
          </div>
        </li>
      );
    }

    return (
      <li key={item.id}>
        <Link
          href={item.href ?? "#"}
          onClick={(event) => {
            if (onNavigate) {
              event.preventDefault();
              onNavigate(item);
            }

            if (isMobile) onCloseMobile();
          }}
          className={[
            "group relative flex items-center justify-between gap-2",
            "rounded-xl px-3 font-medium transition-colors duration-200",
            depth > 0 ? "py-2 text-[12px]" : "py-[10px] text-[13px]",
            active
              ? "bg-accent-light text-accent-dark shadow-sm ring-1 ring-brand-accent/20"
              : "text-text-secondary hover:bg-hover hover:text-text-primary",
          ].join(" ")}
        >
          {active && (
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-brand-accent"
            />
          )}

          <span className="flex min-w-0 items-center gap-3">
            {item.icon ? (
              <span
                className={[
                  "flex shrink-0 items-center justify-center transition-colors",
                  depth > 0 ? "h-4 w-4" : iconClass,
                  active
                    ? "text-brand-accent"
                    : "text-text-muted group-hover:text-brand-accent",
                ].join(" ")}
              >
                {item.icon}
              </span>
            ) : (
              <span
                className={[
                  "h-1.5 w-1.5 shrink-0 rounded-full",
                  active ? "bg-brand-accent" : "bg-text-placeholder",
                ].join(" ")}
              />
            )}

            <span className="truncate">{item.label}</span>
          </span>

          {item.badge !== undefined && (
            <span
              className={[
                "shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold",
                active
                  ? "bg-brand-accent text-white"
                  : "bg-hover text-text-muted",
              ].join(" ")}
            >
              {item.badge}
            </span>
          )}
        </Link>
      </li>
    );
  };

  const renderSidebarInner = (isMobile: boolean) => (
    <div className="flex h-full w-64 shrink-0 flex-col bg-surface">
      {/* Brand Header */}
      <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-border px-5">
        <Link
          href="/dashboard"
          onClick={() => {
            if (isMobile) onCloseMobile();
          }}
          className="flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/40"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary text-white shadow-md shadow-brand-accent/10">
            <LuShieldCheck className="h-[21px] w-[21px]" />
          </span>

          <span className="min-w-0 leading-tight">
            <span className="block text-[16px] font-bold tracking-tight text-text-primary">
              {brandName}
            </span>
            <span className="mt-1 block text-[10px] font-medium tracking-wide text-text-muted">
              {brandSubtitle}
            </span>
          </span>
        </Link>

        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-hover hover:text-text-primary"
          >
            <LuX className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav
        aria-label="SaaS Admin Sidebar Navigation"
        className="flex-1 space-y-6 overflow-y-auto px-3 py-6"
      >
        {sections.map((section) => (
          <div key={section.title}>
            <p className="mb-2.5 px-3 text-[10px] font-bold uppercase tracking-[0.13em] text-text-muted">
              {section.title}
            </p>

            <ul className="space-y-1">
              {section.items.map((item) => renderNavItem(item, isMobile))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="shrink-0 space-y-3 border-t border-border p-4">
        {/* Appearance */}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-text-primary">
              Appearance
            </p>
          </div>

          <ThemeToggle />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        aria-hidden={!isDesktopOpen}
        className={[
          "sticky top-0 hidden h-screen shrink-0 overflow-hidden",
          "border-border bg-surface transition-[width,opacity] duration-300 ease-in-out",
          "lg:block",
          isDesktopOpen
            ? "w-64 border-r opacity-100"
            : "pointer-events-none w-0 border-r-0 opacity-0",
        ].join(" ")}
      >
        {renderSidebarInner(false)}
      </aside>

      {/* Mobile Backdrop */}
      <div
        aria-hidden="true"
        onClick={onCloseMobile}
        className={[
          "fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px]",
          "transition-opacity duration-300 lg:hidden",
          isMobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        ].join(" ")}
      />

      {/* Mobile Drawer */}
      <aside
        aria-label="Mobile Navigation"
        aria-hidden={!isMobileOpen}
        className={[
          "fixed inset-y-0 left-0 z-50 h-screen w-64",
          "border-r border-border bg-surface shadow-2xl",
          "transition-transform duration-300 ease-in-out lg:hidden",
          isMobileOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        {renderSidebarInner(true)}
      </aside>
    </>
  );
}

export default DashboardSidebar;
