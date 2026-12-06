"use client";

import React, { useState } from "react";
import {
  LuActivity,
  LuArrowUpRight,
  LuBuilding2,
  LuClock,
  LuCrown,
  LuDollarSign,
  LuTrendingUp,
} from "react-icons/lu";
import { Button, Input, Select } from "@/components/Reusable";

interface StatCard {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: React.ReactNode;
  accentClass: string;
}

const stats: StatCard[] = [
  {
    label: "Monthly Recurring Revenue",
    value: "$48,920",
    change: "+18.4%",
    positive: true,
    icon: <LuDollarSign className="h-5 w-5" />,
    accentClass: "bg-accent-light text-accent-dark",
  },
  {
    label: "Active Tenants",
    value: "128",
    change: "+12.1%",
    positive: true,
    icon: <LuBuilding2 className="h-5 w-5" />,
    accentClass: "bg-success/15 text-success",
  },
  {
    label: "Paid Subscriptions",
    value: "94",
    change: "+6.8%",
    positive: true,
    icon: <LuCrown className="h-5 w-5" />,
    accentClass: "bg-brand-accent/15 text-brand-accent",
  },
  {
    label: "Open Support Tickets",
    value: "8",
    change: "-4.2%",
    positive: false,
    icon: <LuClock className="h-5 w-5" />,
    accentClass: "bg-warning/15 text-warning",
  },
];

const recentActivity = [
  {
    id: "ACT-1042",
    customer: "Acme Cloud Ltd.",
    action: "Upgraded to Enterprise SaaS Tier",
    amount: "$490.00",
    status: "Completed",
    time: "4 mins ago",
  },
  {
    id: "ACT-1041",
    customer: "NextGen Retail",
    action: "Added 12 workspace admin seats",
    amount: "$180.00",
    status: "Completed",
    time: "22 mins ago",
  },
  {
    id: "ACT-1040",
    customer: "Delta Logistics",
    action: "Trial conversion pending invoice",
    amount: "$320.00",
    status: "Pending",
    time: "1 hr ago",
  },
  {
    id: "ACT-1039",
    customer: "FinPulse Technologies",
    action: "Renewed annual API quota add-on",
    amount: "$840.00",
    status: "Completed",
    time: "3 hrs ago",
  },
];

export function DashboardOverview() {
  const [period, setPeriod] = useState("7d");
  const [quickNote, setQuickNote] = useState("");

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-primary via-brand-primary to-accent-dark p-6 text-white shadow-lg sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-brand-accent/25 blur-2xl"
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-accent-light backdrop-blur-xs">
              <LuTrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              Performance up 18.4% this week
            </span>
            <h2 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
              Good evening, Mahbubul
            </h2>
            <p className="mt-1 max-w-xl text-sm text-white/80">
              Monitor live activity, manage orders, and toggle the left sidebar
              anytime from the top bar.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <Button
              variant="accent"
              size="md"
              rightIcon={<LuArrowUpRight className="h-4 w-4" />}
            >
              View Reports
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group rounded-2xl border border-border bg-surface p-5 shadow-2xs transition-all duration-150 hover:border-brand-accent/40 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                  {stat.label}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-text-primary">
                  {stat.value}
                </p>
              </div>
              <span
                className={[
                  "flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-150 group-hover:scale-105",
                  stat.accentClass,
                ].join(" ")}
              >
                {stat.icon}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-xs">
              <span
                className={[
                  "font-semibold",
                  stat.positive ? "text-success" : "text-warning",
                ].join(" ")}
              >
                {stat.change}
              </span>
              <span className="text-text-muted">vs last period</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Activity Table / List */}
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-2xs lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-light text-accent-dark">
                <LuActivity className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  Recent Activity
                </h3>
                <p className="text-xs text-text-muted">
                  Latest workspace transactions and events
                </p>
              </div>
            </div>

            <div className="w-40">
              <Select
                size="sm"
                value={period}
                onChange={setPeriod}
                options={[
                  { value: "24h", label: "Last 24 hours" },
                  { value: "7d", label: "Last 7 days" },
                  { value: "30d", label: "Last 30 days" },
                ]}
              />
            </div>
          </div>

          <div className="divide-y divide-border">
            {recentActivity.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-2 py-3.5 transition-colors hover:bg-hover/60 sm:flex-row sm:items-center sm:rounded-xl sm:px-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-text-primary">
                    {item.customer}
                  </p>
                  <p className="truncate text-xs text-text-muted">
                    {item.action} • {item.time}
                  </p>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-center">
                  <span className="text-sm font-semibold tabular-nums text-text-primary">
                    {item.amount}
                  </span>
                  <span
                    className={[
                      "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                      item.status === "Completed"
                        ? "bg-success/15 text-success"
                        : "bg-warning/15 text-warning",
                    ].join(" ")}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Action Card */}
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-2xs">
          <h3 className="text-base font-semibold text-text-primary">
            Quick Broadcast
          </h3>
          <p className="mt-1 text-xs text-text-muted">
            Send a quick status update to your workspace team.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setQuickNote("");
            }}
            className="mt-4 space-y-4"
          >
            {/* <Input
              label="Announcement"
              placeholder="Write a short update..."
              value={quickNote}
              name=""
              register={re}
            /> */}

            <Select
              label="Channel"
              defaultValue="all"
              options={[
                { value: "all", label: "All Team Members" },
                { value: "ops", label: "Operations" },
                { value: "sales", label: "Sales & Support" },
              ]}
            />

            <div className="flex items-center gap-2 pt-1">
              <Button type="submit" variant="primary" fullWidth>
                Publish Note
              </Button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

export default DashboardOverview;
