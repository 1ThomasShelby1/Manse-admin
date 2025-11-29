import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const officialsApi = createApi({
  reducerPath: "officialsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/officials",
  }),

  endpoints: (builder) => ({

    officialLogin: builder.mutation({
      query: (credentials) => ({
        url: "/official-login",
        method: "POST",
        body: credentials,
      }),
    }),

    addOfficial: builder.mutation({
      query: (formData) => ({
        url: "/add-official",
        method: "POST",
        body: formData,
      }),
    }),

    getOfficials: builder.query({
      query: () => "/get-officials",
    }),

    deleteOfficial: builder.mutation({
      query: (id) => ({
        url: `/delete-official/${id}`,
        method: "DELETE",
      }),
    }),

    updateOfficial: builder.mutation({
      query: ({ id, data }) => ({
        url: `/update-official/${id}`,
        method: "PUT",
        body: data,
      }),
    }),

  }),
});

export const {
  useOfficialLoginMutation,
  useAddOfficialMutation,
  useGetOfficialsQuery,
  useDeleteOfficialMutation,
  useUpdateOfficialMutation,
} = officialsApi;
