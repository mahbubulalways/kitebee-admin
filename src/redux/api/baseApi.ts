import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_TAGS } from "./apiTags";

export const baseApi = createApi({
  reducerPath: "api",

  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL,

    credentials: "include",

    // prepareHeaders: (headers) => {
    //   // headers.set("Accept", "application/json");
    //   return headers;
    // },
  }),

  tagTypes: [...API_TAGS],

  endpoints: () => ({}),
});
