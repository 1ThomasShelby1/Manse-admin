import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://shubh-prabhat-news-backend.onrender.com',
  }),
  endpoints: (builder) => ({
    getAllUsers: builder.query({
      query: () => ({
        url: '/user/auth/getall',
        method: 'GET',
      }),
    }),
    deleteUserById: builder.mutation({
      query: (userId) => ({
        url: `/user/auth/user/${userId}`,
        method: 'DELETE',
      }),
    }),
  }),
});

export const { useGetAllUsersQuery, useDeleteUserByIdMutation } = userApi;
