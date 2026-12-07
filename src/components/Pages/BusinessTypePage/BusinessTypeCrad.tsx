"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BusinessTypeUpdateModal from "@/components/Modals/UpdateModal/BusinessTypeUpdateModal";

import {
  Card,
  CardAction,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/Shared/card";

import {
  IBusinessRoles,
  IBusinessTypeResponse,
} from "@/redux/service/business-type/business-type.type";

import dateFormatter from "@/utils/dateFormatter";

import {
  LuArrowUpRight,
  LuBriefcaseBusiness,
  LuCalendarDays,
  LuEye,
  LuPencil,
} from "react-icons/lu";

interface SelectedBusiness {
  id: string;
  name: string;
  description: string;
  image: string;
  isActive: boolean;
  roles: string[];
}

export default function BusinessTypeCard({
  businessTypes,
}: {
  businessTypes: IBusinessTypeResponse[];
}) {
  const router = useRouter();

  const [selectedBusiness, setSelectedBusiness] =
    useState<SelectedBusiness | null>(null);

  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

  const handleEdit = (business: IBusinessTypeResponse) => {
    setSelectedBusiness({
      id: business.id,
      name: business.name,
      description: business.description ?? "",
      image: business.image ?? "",
      isActive: business.isActive,
      roles: business.businessRoles.map((bs) => bs.role.id),
    });

    setIsUpdateModalOpen(true);
  };

  const handleCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
    setSelectedBusiness(null);
  };

  const handleView = (business: IBusinessTypeResponse) => {
    router.push(`/dashboard/business-types/${business.id}`);
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {businessTypes?.map((business) => (
          <Card
            key={business.id}
            className="group flex flex-col transition-all duration-200 hover:border-brand-accent/40 hover:shadow-md"
          >
            <CardHeader className="p-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-accent-light">
                  {business.image ? (
                    <img
                      src={business.image}
                      alt={business.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <LuBriefcaseBusiness className="h-6 w-6 text-brand-accent" />
                  )}
                </div>

                <div className="min-w-0">
                  <CardTitle className="truncate text-sm font-bold">
                    {business.name}
                  </CardTitle>

                  <p className="mt-1 truncate text-xs text-text-muted">
                    /{business.slug}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                  business.isActive
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400"
                    : "bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-400"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    business.isActive ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />

                {business.isActive ? "Active" : "Inactive"}
              </span>

              <CardAction
                items={[
                  {
                    label: "Edit",
                    icon: <LuPencil />,
                    onClick: () => handleEdit(business),
                  },
                  {
                    label: "View",
                    icon: <LuEye />,
                    onClick: () => handleView(business),
                  },
                ]}
              />
            </CardHeader>

            <CardBody className="flex-1 px-5 pb-5 pt-0">
              <p className="min-h-10 text-sm leading-5 text-text-secondary">
                {business.description || "No description available."}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {business.businessRoles?.map((businessRole: IBusinessRoles) => (
                  <span
                    key={businessRole.role.name}
                    className="rounded-md bg-accent-light px-2.5 py-1 text-xs font-medium text-brand-accent"
                  >
                    {businessRole.role.name}
                  </span>
                ))}
              </div>
            </CardBody>

            <CardFooter className="mt-auto flex items-center justify-between border-t border-border px-5 py-4">
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <LuCalendarDays className="h-3.5 w-3.5" />

                <span>
                  Created{" "}
                  {dateFormatter(business.createdAt, {
                    format: "longDate",
                  })}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleView(business)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-accent transition-colors hover:text-accent-dark"
              >
                View Details
                <LuArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <BusinessTypeUpdateModal
        isOpen={isUpdateModalOpen}
        onClose={handleCloseUpdateModal}
        business={selectedBusiness}
      />
    </>
  );
}
