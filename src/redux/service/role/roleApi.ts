import { baseApi } from "@/redux/api/baseApi";

import type {
  CreateRolePayload,
  IRole,
  RoleQueryParams,
  UpdateRolePayload,
} from "./roleTypes";
import { TApiResponse, TPaginatedResponse } from "@/redux/types";

export const roleApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all roles
    getRoles: builder.query<TPaginatedResponse<IRole>, RoleQueryParams>({
      query: (params) => ({
        url: "/roles",
        method: "GET",
        params,
      }),

      providesTags: (result) =>
        result
          ? [
              ...result.data.map((role) => ({
                type: "Role" as const,
                id: role.id,
              })),
              { type: "Role", id: "LIST" },
            ]
          : [{ type: "Role", id: "LIST" }],
    }),

    // Get all roles Options
    getRolesOptions: builder.query<TPaginatedResponse<IRole>, RoleQueryParams>({
      query: (params) => ({
        url: "/roles/options",
        method: "GET",
        params,
      }),

      providesTags: (result) =>
        result
          ? [
              ...result.data.map((role) => ({
                type: "Role" as const,
                id: role.id,
              })),
              { type: "Role", id: "LIST" },
            ]
          : [{ type: "Role", id: "LIST" }],
    }),

    // Get single role
    getRoleById: builder.query<TApiResponse<IRole>, string>({
      query: (id) => `/roles/${id}`,

      providesTags: (_result, _error, id) => [{ type: "Role", id }],
    }),

    // Create role
    createRole: builder.mutation<TApiResponse<IRole>, CreateRolePayload>({
      query: (body) => ({
        url: "/roles",
        method: "POST",
        body,
      }),

      invalidatesTags: [{ type: "Role", id: "LIST" }],
    }),

    // Update role
    updateRole: builder.mutation<
      TApiResponse<IRole>,
      { id: string; body: UpdateRolePayload }
    >({
      query: ({ id, body }) => ({
        url: `/roles/${id}`,
        method: "PATCH",
        body,
      }),

      invalidatesTags: (_result, _error, { id }) => [
        { type: "Role", id },
        { type: "Role", id: "LIST" },
      ],
    }),

    // Delete role
    deleteRole: builder.mutation<TApiResponse<null>, string>({
      query: (id) => ({
        url: `/roles/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: (_result, _error, id) => [
        { type: "Role", id },
        { type: "Role", id: "LIST" },
      ],
    }),
  }),

  overrideExisting: false,
});

export const {
  useGetRolesQuery,
  useGetRoleByIdQuery,
  useGetRolesOptionsQuery,
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useDeleteRoleMutation,
} = roleApi;
