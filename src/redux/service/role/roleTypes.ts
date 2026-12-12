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
