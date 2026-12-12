import { baseApi } from "@/redux/api/baseApi";
import { ILoginPayload, ILoginResponse } from "./auth-types";
import { TApiResponse } from "@/redux/types";

export const businessApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    loginUser: builder.mutation<TApiResponse<ILoginResponse>, ILoginPayload>({
      query: (body) => ({
        url: "/admin/auth/login",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "LOGIN", id: "LIST" }],
    }),
  }),

  overrideExisting: false,
});

export const { useLoginUserMutation } = businessApi;
