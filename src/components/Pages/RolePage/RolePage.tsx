"use client";

import { useMemo, useState } from "react";
import {
  LuPlus,
  LuSearch,
  LuPencil,
  LuTrash2,
  LuShieldCheck,
  LuUsers,
  LuUserCog,
  LuEye,
  LuExternalLink,
} from "react-icons/lu";

import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableData,
  TablePagination,
  TableEmpty,
  TableLoading,
  TableError,
} from "@/components/Shared/table";

import TableActionMenu from "@/components/Shared/table/TableActionMenu";
import { Button, Select } from "@/components/Reusable";
import StatCard from "@/components/Common/StatCard";
import StatusBadge from "@/components/Common/StatusBadge";
import RoleTypeBadge from "./RoleTypeBadge";
import CreateRoleModal from "@/components/Modals/CreateModal/CreateRoleModal";

import { useGetRolesQuery } from "@/redux/service/role/roleApi";
import UpdateRoleModal from "@/components/Modals/UpdateModal/UpdateRoleModal";
import { IRole } from "@/redux/service/role/roleTypes";
import { getErrorMessage } from "@/utils/getErrorMessage";

type StatusFilter = "all" | "active" | "inactive";
type RoleTypeFilter = "all" | "system" | "custom";

export default function RolePage() {
  // API
  const { data, isLoading, isError, refetch, error } = useGetRolesQuery({});

  // API response data
  const roles: IRole[] = data?.data ?? [];
  // Error message
  const errorMessage = isError ? getErrorMessage(error) : null;
  // Modal
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Filters
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [typeFilter, setTypeFilter] = useState<RoleTypeFilter>("all");
  const [selectedRole, setSelectedRole] = useState<IRole | null>(null);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Statistics (based on currently fetched roles)
  const totalRoles = roles.length;

  const activeRoles = roles.filter((role) => role.isActive).length;

  const systemRoles = roles.filter((role) => role.isSystem).length;

  // Search and filtering
  const filteredRoles = useMemo(() => {
    return roles.filter((role) => {
      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        role.name.toLowerCase().includes(searchValue) ||
        role.slug.toLowerCase().includes(searchValue) ||
        (role.description ?? "").toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && role.isActive) ||
        (statusFilter === "inactive" && !role.isActive);

      const matchesType =
        typeFilter === "all" ||
        (typeFilter === "system" && role.isSystem) ||
        (typeFilter === "custom" && !role.isSystem);

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [roles, search, statusFilter, typeFilter]);

  // Pagination
  const paginatedRoles = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;

    return filteredRoles.slice(startIndex, startIndex + pageSize);
  }, [filteredRoles, currentPage, pageSize]);

  // Handlers
  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleStatusFilter = (value: StatusFilter) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleTypeFilter = (value: RoleTypeFilter) => {
    setTypeFilter(value);
    setCurrentPage(1);
  };

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setCurrentPage(1);
  };

  const handleEdit = (role: IRole) => {
    setSelectedRole(role);
    setIsEditOpen(true);
  };

  const handleViewDetails = (role: IRole) => {
    setSelectedRole(role);
    setIsDetailsOpen(true);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-text-primary">
            Role Management
          </h1>

          <p className="mt-1 text-sm text-text-secondary">
            Manage roles and control access across your platform.
          </p>
        </div>

        <Button
          onClick={() => setIsCreateOpen(true)}
          leftIcon={<LuPlus size={17} />}
          variant="accent"
        >
          Create Role
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Roles"
          value={totalRoles}
          description="Total roles currently fetched"
          icon={<LuUsers size={20} />}
        />

        <StatCard
          title="Active Roles"
          value={activeRoles}
          description="Active roles currently fetched"
          icon={<LuUserCog size={20} />}
        />

        <StatCard
          title="System Roles"
          value={systemRoles}
          description="Built-in roles currently fetched"
          icon={<LuShieldCheck size={20} />}
        />
      </div>

      {/* Table Section */}
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-text-primary">
              All Roles
            </h2>

            <p className="mt-1 text-xs text-text-secondary">
              Browse and manage platform roles.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            {/* Search */}
            <div className="relative">
              <LuSearch
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search roles..."
                className="h-9 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-placeholder focus:border-brand-primary sm:w-56"
              />
            </div>

            {/* Status Filter */}
            <Select
              value={statusFilter}
              onChange={(value) => handleStatusFilter(value as StatusFilter)}
              size="sm"
              className="h-9 min-h-9 min-w-32 rounded-lg"
              options={[
                { value: "all", label: "All Status" },
                { value: "active", label: "Active" },
                { value: "inactive", label: "Inactive" },
              ]}
            />

            {/* Type Filter */}
            <Select
              value={typeFilter}
              onChange={(value) => handleTypeFilter(value as RoleTypeFilter)}
              size="sm"
              className="h-9 min-h-9 min-w-32 rounded-lg"
              options={[
                { value: "all", label: "All Types" },
                { value: "system", label: "System" },
                { value: "custom", label: "Custom" },
              ]}
            />
          </div>
        </div>

        {/* Table */}
        <Table density="comfortable" minWidth="850px">
          <TableHead>
            <TableRow>
              <TableData as="th">Role</TableData>
              <TableData as="th">Slug</TableData>
              <TableData as="th">Type</TableData>
              <TableData as="th">Status</TableData>
              <TableData as="th">Created At</TableData>

              <TableData as="th">Actions</TableData>
            </TableRow>
          </TableHead>

          <TableBody>
            {isLoading ? (
              <TableLoading rows={5} columns={6} />
            ) : isError ? (
              <TableError
                colSpan={6}
                title="Failed to load roles"
                description={errorMessage!}
              />
            ) : paginatedRoles.length === 0 ? (
              <TableEmpty
                colSpan={6}
                title="No roles found"
                description={
                  search || statusFilter !== "all" || typeFilter !== "all"
                    ? "Try changing your search or filters."
                    : "Create your first role to get started."
                }
              />
            ) : (
              paginatedRoles.map((role) => (
                <TableRow key={role.id}>
                  {/* Role */}
                  <TableData>
                    <div className="flex flex-col gap-1">
                      <span className="font-medium text-text-primary">
                        {role.name}
                      </span>

                      <span className="max-w-[240px] truncate text-xs text-text-muted">
                        {role.description || "No description"}
                      </span>
                    </div>
                  </TableData>

                  {/* Slug */}
                  <TableData>
                    <span className="rounded-md bg-hover px-2 py-1 font-mono text-xs text-text-secondary">
                      {role.slug}
                    </span>
                  </TableData>

                  {/* Type */}
                  <TableData>
                    <RoleTypeBadge system={role.isSystem} />
                  </TableData>

                  {/* Status */}
                  <TableData>
                    <StatusBadge active={role.isActive} />
                  </TableData>

                  {/* Date */}
                  <TableData>
                    <span className="whitespace-nowrap text-xs text-text-secondary">
                      {formatDate(role.createdAt)}
                    </span>
                  </TableData>

                  {/* Actions */}
                  <TableData>
                    <TableActionMenu
                      align="right"
                      actions={[
                        {
                          label: "Edit Role",
                          icon: <LuPencil size={15} />,
                          // disabled: role.isSystem,
                          onClick: () => handleEdit(role),
                        },
                      ]}
                    />
                  </TableData>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination */}
        {!isLoading && !isError && filteredRoles.length > 0 && (
          <TablePagination
            currentPage={currentPage}
            totalItems={filteredRoles.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={handlePageSizeChange}
            pageSizeOptions={[5, 10, 20, 50]}
          />
        )}

        {/* Retry */}
        {isError && (
          <div className="flex justify-end border-t border-border p-4">
            <Button variant="outline" onClick={() => refetch()}>
              Retry
            </Button>
          </div>
        )}
      </div>

      {/* Create Role Modal */}
      <CreateRoleModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />

      <UpdateRoleModal
        isOpen={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedRole(null);
        }}
        role={selectedRole}
      />
    </div>
  );
}
