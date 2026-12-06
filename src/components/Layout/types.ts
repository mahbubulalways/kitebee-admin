import type React from "react";

export interface NavItem {
  id: string;
  label: string;
  href?: string;
  icon?: React.ReactNode;
  badge?: string | number;
  children?: NavItem[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export interface DashboardUser {
  name: string;
  email: string;
  role?: string;
  initials?: string;
}

export interface DashboardNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  unread?: boolean;
}
