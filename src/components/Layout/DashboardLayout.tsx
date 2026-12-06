"use client";

import React, { useEffect, useState } from "react";
import { DashboardMain } from "./DashboardMain";
import { DashboardNavbar } from "./DashboardNavbar";
import { DashboardOverview } from "./DashboardOverview";
import { DashboardSidebar } from "./DashboardSidebar";

import type {
  DashboardNotification,
  DashboardUser,
  NavItem,
  NavSection,
} from "./types";

export interface DashboardLayoutProps {
  children?: React.ReactNode;
  brandName?: string;
  brandSubtitle?: string;
  pageTitle?: string;
  breadcrumb?: string;
  mainHeading?: string;
  mainDescription?: string;
  mainActions?: React.ReactNode;
  navSections?: NavSection[];
  activeHref?: string;
  defaultSidebarOpen?: boolean;
  user?: DashboardUser;
  notifications?: DashboardNotification[];
  onNavigate?: (item: NavItem) => void;
  onSignOut?: () => void;
  navbarRightSlot?: React.ReactNode;
}

export function DashboardLayout({
  children,
  brandName,
  brandSubtitle = "SaaS Admin Panel",
  pageTitle = "SaaS Overview",
  breadcrumb = "Admin",
  mainHeading,
  mainDescription,
  mainActions,
  navSections,
  activeHref,
  defaultSidebarOpen = true,
  user,
  notifications,
  onNavigate,
  onSignOut,
  navbarRightSlot,
}: DashboardLayoutProps) {
  const [desktopOpen, setDesktopOpen] = useState(defaultSidebarOpen);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!mobileOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);
  }, [mobileOpen]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background text-text-primary">
      <DashboardSidebar
        brandName={brandName}
        brandSubtitle={brandSubtitle}
        sections={navSections}
        activeHref={activeHref}
        isDesktopOpen={desktopOpen}
        isMobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onNavigate={onNavigate}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <DashboardNavbar
          pageTitle={pageTitle}
          breadcrumb={breadcrumb}
          isDesktopSidebarOpen={desktopOpen}
          onToggleDesktopSidebar={() => setDesktopOpen((prev) => !prev)}
          onOpenMobileSidebar={() => setMobileOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          user={user}
          notifications={notifications}
          onSignOut={onSignOut}
          rightSlot={navbarRightSlot}
        />

        <DashboardMain
          heading={mainHeading}
          description={mainDescription}
          actions={mainActions}
        >
          {children || <DashboardOverview />}
        </DashboardMain>
      </div>
    </div>
  );
}

export default DashboardLayout;
