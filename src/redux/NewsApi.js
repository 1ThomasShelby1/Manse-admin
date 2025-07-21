import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const newsApi = createApi({
  reducerPath: 'newsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://shubh-prabhat-news-backend.onrender.com',
  }),
  endpoints: (builder) => ({
    // Existing endpoints:
    getAllNewsRequests: builder.query({
      query: () => '/admin/subcategories/getallPendingNews',
    }),
    updateNewsStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/admin/subcategories/status/${id}`,
        method: 'PUT',
        body: { status },
      }),
    }),

    // ✅ NEW ENDPOINT to get all offers
    getAllOffers: builder.query({
      query: () => '/admin/offer/allOffer',
    }),
  }),
});

export const {
  useGetAllNewsRequestsQuery,
  useUpdateNewsStatusMutation,
  useGetAllOffersQuery, // ✅ export new query hook
} = newsApi;
