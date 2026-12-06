import { baseApi } from "@/redux/api/baseApi";

import { BusinessType } from "@/components/types/business-types";
import {
  ApiResponse,
  BusinessTypeQueryParams,
  CreateBusinessTypeRequest,
  IBusinessType,
  PaginatedResponse,
  UpdateBusinessTypePayload,
} from "./business-type.type";

export const businessApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all businesses
    getBusinesses: builder.query<
      PaginatedResponse<IBusinessType>,
      BusinessTypeQueryParams
    >({
      query: (params) => ({
        url: "/business-type",
        method: "GET",
        params,
      }),

      providesTags: (result) =>
        result
          ? [
              ...result.data.map((business: BusinessType) => ({
                type: "BusinessType" as const,
                id: business.id,
              })),
              { type: "BusinessType", id: "LIST" },
            ]
          : [{ type: "BusinessType", id: "LIST" }],
    }),

    // Get single business
    getBusinessById: builder.query<ApiResponse<IBusinessType>, string>({
      query: (id) => `/business-type/${id}`,

      providesTags: (_result, _error, id) => [{ type: "BusinessType", id }],
    }),

    // Create business
    createBusiness: builder.mutation<
      ApiResponse<IBusinessType>,
      CreateBusinessTypeRequest
    >({
      query: (body) => ({
        url: "/business-type",
        method: "POST",
        body,
      }),

      invalidatesTags: [{ type: "BusinessType", id: "LIST" }],
    }),

    // Update business
    updateBusiness: builder.mutation<
      ApiResponse<IBusinessType>,
      { id: string; body: UpdateBusinessTypePayload }
    >({
      query: ({ id, body }) => ({
        url: `/business-type/${id}`,
        method: "PATCH",
        body,
      }),

      invalidatesTags: (_result, _error, { id }) => [
        { type: "BusinessType", id },
        { type: "BusinessType", id: "LIST" },
      ],
    }),

    // Delete business
    deleteBusiness: builder.mutation<ApiResponse<null>, string>({
      query: (id) => ({
        url: `/business-type/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: (_result, _error, id) => [
        { type: "BusinessType", id },
        { type: "BusinessType", id: "LIST" },
      ],
    }),
  }),

  overrideExisting: false,
});

export const {
  useGetBusinessesQuery,
  useGetBusinessByIdQuery,
  useCreateBusinessMutation,
  useUpdateBusinessMutation,
  useDeleteBusinessMutation,
} = businessApi;
