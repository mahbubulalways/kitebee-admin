"use client";

import React from "react";
import {
  LuBell,
  LuChevronRight,
  LuLogOut,
  LuMenu,
  LuPanelLeftClose,
  LuPanelLeftOpen,
  LuPlus,
  LuSearch,
  LuSettings,
  LuUser,
} from "react-icons/lu";
import { Button, Dropdown } from "@/components/Reusable";
import type { DropdownItem } from "@/components/Reusable";
import type { DashboardNotification, DashboardUser } from "./types";
import ThemeToggle from "../Reusable/ThemeToggle";

const defaultUser: DashboardUser = {
  name: "Mahbubul",
  email: "mahbubul@kitebee.io",
  role: "Administrator",
  initials: "MB",
};

const defaultNotifications: DashboardNotification[] = [
  {
    id: "n1",
    title: "New order received",
    description: "Order #KB-4092 from Dhaka HQ",
    time: "2m ago",
    unread: true,
  },
  {
    id: "n2",
    title: "Server health check passed",
    description: "All API nodes responding in 42ms",
    time: "1h ago",
    unread: false,
  },
  {
    id: "n3",
    title: "Weekly report ready",
    description: "Revenue summary for this week",
    time: "5h ago",
    unread: false,
  },
];

export interface DashboardNavbarProps {
  pageTitle?: string;
  breadcrumb?: string;
  isDesktopSidebarOpen: boolean;
  onToggleDesktopSidebar: () => void;
  onOpenMobileSidebar: () => void;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  user?: DashboardUser;
  notifications?: DashboardNotification[];
  onSignOut?: () => void;
  rightSlot?: React.ReactNode;
}

export function DashboardNavbar({
  pageTitle = "Dashboard",
  breadcrumb = "Overview",
  isDesktopSidebarOpen,
  onToggleDesktopSidebar,
  onOpenMobileSidebar,
  searchQuery,
  onSearchChange,
  user = defaultUser,
  notifications = defaultNotifications,
  onSignOut,
  rightSlot,
}: DashboardNavbarProps) {
  const unreadCount = notifications.filter((n) => n.unread).length;

  const initials =
    user.initials ??
    user.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const notificationItems: DropdownItem[] = [
    ...notifications.map((n) => ({
      id: n.id,
      label: n.title,
      description: `${n.description} • ${n.time}`,
      icon: (
        <span
          className={[
            "mt-1 h-2 w-2 rounded-full",
            n.unread ? "bg-brand-accent" : "bg-border",
          ].join(" ")}
        />
      ),
    })),
    { type: "divider" },
    {
      id: "mark-read",
      label: "View all notifications",
      href: "#notifications",
    },
  ];

  const userMenuItems: DropdownItem[] = [
    {
      id: "profile",
      label: "My Profile",
      description: user.email,
      icon: <LuUser className="h-4 w-4" />,
      href: "/dashboard/settings",
    },
    {
      id: "settings",
      label: "Workspace Settings",
      icon: <LuSettings className="h-4 w-4" />,
      shortcut: "⌘,",
      href: "/dashboard/settings",
    },
    { type: "divider" },
    {
      id: "logout",
      label: "Sign out",
      icon: <LuLogOut className="h-4 w-4" />,
      danger: true,
      onClick: onSignOut,
    },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface/90 px-4 backdrop-blur-md sm:px-6">
      {/* Left: Sidebar Toggle Button + Breadcrumb / Title */}
      <div className="flex min-w-0 items-center gap-3">
        {/* Mobile Drawer Button */}
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors hover:border-brand-accent/40 hover:bg-hover hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/30 lg:hidden"
        >
          <LuMenu className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Desktop Sidebar Hide/Show Button */}
        <button
          type="button"
          onClick={onToggleDesktopSidebar}
          aria-label={isDesktopSidebarOpen ? "Hide sidebar" : "Show sidebar"}
          title={isDesktopSidebarOpen ? "Hide sidebar" : "Show sidebar"}
          className="hidden h-9 cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface px-2.5 text-xs font-medium text-text-secondary transition-all hover:border-brand-accent/40 hover:bg-hover hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/30 lg:inline-flex"
        >
          {isDesktopSidebarOpen ? (
            <LuPanelLeftClose className="h-5 w-5" aria-hidden="true" />
          ) : (
            <LuPanelLeftOpen className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        {/* Title & Breadcrumb */}
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-sm font-semibold text-text-primary sm:text-base">
            {pageTitle}
          </span>
          {breadcrumb && (
            <span className="hidden items-center gap-1.5 text-xs text-text-muted sm:inline-flex">
              <LuChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="rounded-md bg-accent-light/60 px-2 py-0.5 font-medium text-accent-dark">
                {breadcrumb}
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Right: Search + Actions + Notifications + User Menu */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search Bar */}
        <div className="relative hidden md:flex items-center">
          <LuSearch
            className="pointer-events-none absolute left-3 h-4 w-4 text-text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search anything..."
            aria-label="Search dashboard"
            className="h-9 w-52 rounded-lg border border-border bg-background pl-9 pr-12 text-xs text-text-primary placeholder:text-text-placeholder transition-all focus:w-64 focus:border-brand-accent focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
          />
          <kbd className="pointer-events-none absolute right-2.5 rounded border border-border bg-surface px-1.5 py-0.5 text-[10px] font-medium text-text-muted">
            ⌘K
          </kbd>
        </div>

        {rightSlot}

        <Button
          variant="accent"
          size="sm"
          leftIcon={<LuPlus className="h-3.5 w-3.5" />}
          className="hidden sm:inline-flex"
        >
          New Item
        </Button>

        {/* Notifications Dropdown */}
        <Dropdown
          align="right"
          widthClassName="w-72 sm:w-80"
          items={notificationItems}
          trigger={
            <span
              aria-label="Notifications"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors hover:border-brand-accent/40 hover:bg-hover hover:text-brand-accent"
            >
              <LuBell className="h-4 w-4" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute right-2 top-2 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-accent" />
                </span>
              )}
            </span>
          }
        />
        {/* User Profile Dropdown */}
        <Dropdown
          align="right"
          widthClassName="w-60"
          items={userMenuItems}
          trigger={
            <span className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface py-1 pl-1.5 pr-2.5 transition-colors hover:border-brand-accent/40 hover:bg-hover">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-primary to-brand-accent text-xs font-semibold text-white">
                {initials}
              </span>
              <span className="hidden text-left leading-tight sm:block">
                <span className="block text-xs font-semibold text-text-primary">
                  {user.name}
                </span>
                {user.role && (
                  <span className="block text-[10px] text-text-muted">
                    {user.role}
                  </span>
                )}
              </span>
            </span>
          }
        />
      </div>
    </header>
  );
}

export default DashboardNavbar;
