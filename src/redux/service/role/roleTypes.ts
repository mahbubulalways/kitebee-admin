export interface IRole {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  isSystem: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRolePayload {
  name: string;
  description: string | null;
  isSystem: boolean;
}

export interface UpdateRolePayload {
  name?: string;
  description?: string | null;
  isActive?: boolean;
  isSystem?: boolean;
}

export interface RoleQueryParams {
  search?: string;
  status?: "all" | "active" | "inactive";
  type?: "all" | "system" | "custom";
  page?: number;
  limit?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
