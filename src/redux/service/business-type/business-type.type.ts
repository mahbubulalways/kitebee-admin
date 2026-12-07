import { IRole } from "../role/roleTypes";
export interface IBusinessRoles {
  role: IRole;
}

export interface IBusinessTypeResponse {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  businessRoles: IBusinessRoles[];
}

export interface CreateBusinessTypePayload {
  name: string;
  description?: string | null;
  image?: File | null | string;
  isActive?: boolean;
  roles: string[];
}

export type CreateBusinessTypeRequest = FormData;

export interface UpdateBusinessTypePayload {
  name?: string;
  description?: string | null;
  image?: string | null;
  isActive?: boolean;
}

export interface BusinessTypeQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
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

// DEFAULT VALUE
export const businessTypeDefaultValues: CreateBusinessTypePayload = {
  name: "",
  description: "",
  image: null,
  isActive: true,
  roles: [],
};
