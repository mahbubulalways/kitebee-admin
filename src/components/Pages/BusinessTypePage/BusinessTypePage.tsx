"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BiCheckCircle } from "react-icons/bi";
import {
  LuPlus,
  LuBriefcaseBusiness,
  LuCircleOff,
  LuCalendarDays,
  LuArrowUpRight,
} from "react-icons/lu";

import StatCard from "@/components/Common/StatCard";
import BusinessTypeCreateModal from "@/components/Modals/CreateModal/BusinessTypeCreateModal";
import { Button } from "@/components/Reusable";
import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/Shared/card";
import EmptyState from "@/components/Shared/empty/EmptyState";
import ErrorState from "@/components/Shared/error/ErrorState";
import LoadingState from "@/components/Shared/loading/LoadingState";

import { useGetBusinessesQuery } from "@/redux/service/business-type/business-type.api";
import { IRole } from "@/redux/service/role/roleTypes";
import dateFormatter from "@/utils/dateFormatter";
import BusinessTypeCrad from "./BusinessTypeCrad";
import { BusinessCardSkeleton } from "@/components/Shared/skeletons/BusinessCardSkeleton";
import StatCardSkeleton from "@/components/Shared/skeletons/StatCardSkeleton";

export default function BusinessTypesPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const { data, isLoading, isFetching, isError, refetch } =
    useGetBusinessesQuery({});

  const businessTypes = data?.data;
  const activeBusinessTypes = businessTypes?.filter(
    (business) => business?.isActive,
  )?.length;

  const handleModalClose = () => {
    setIsCreateOpen(false);
  };

  const stats = [
    {
      label: "Total Business Types",
      value: businessTypes?.length || 0,
      icon: LuBriefcaseBusiness,
    },
    {
      label: "Active Loaded",
      value: activeBusinessTypes || 0,
      icon: BiCheckCircle,
    },
    {
      label: "Inactive Loaded",
      value: businessTypes?.length || 0 - activeBusinessTypes! || 0,
      icon: LuCircleOff,
    },
  ];

  return (
    <div className="min-h-full space-y-6 bg-background">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
            Business Types
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Manage the business categories available on your platform.
          </p>
        </div>

        <Button
          leftIcon={<LuPlus className="h-4 w-4" />}
          onClick={() => setIsCreateOpen(true)}
          variant="accent"
        >
          Create new
        </Button>
      </div>

      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {isLoading ? (
          <LoadingState
            count={3}
            skeleton={StatCardSkeleton}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 col-span-full"
          />
        ) : (
          stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <StatCard
                key={stat.label}
                title={stat.label}
                value={stat.value ?? 0}
                description=""
                icon={<Icon />}
              />
            );
          })
        )}
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-text-primary">
            All Business Types
          </h2>
          <p className="mt-1 text-xs text-text-muted">
            Showing {businessTypes?.length} of {businessTypes?.length} business
            types
          </p>
        </div>

        {isLoading ? (
          <LoadingState skeleton={BusinessCardSkeleton} />
        ) : isError ? (
          <ErrorState
            message="Failed to load business types."
            onRetry={refetch}
          />
        ) : !businessTypes?.length ? (
          <EmptyState
            icon={<LuBriefcaseBusiness className="h-7 w-7 text-brand-accent" />}
            title="No business types yet"
            description="Get started by creating your first business type."
            action={
              <Button
                leftIcon={<LuPlus className="h-4 w-4" />}
                onClick={() => setIsCreateOpen(true)}
                variant="accent"
              >
                Create Business Type
              </Button>
            }
          />
        ) : (
          <BusinessTypeCrad businessTypes={businessTypes!} />
        )}

        {/* {isFetching && !isLoading && (
          <LoadingState
            count={3}
            skeleton={BusinessCardSkeleton}
            className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
          />
        )} */}
      </section>
      <BusinessTypeCreateModal
        isOpen={isCreateOpen}
        onClose={handleModalClose}
      />
    </div>
  );
}
