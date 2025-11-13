// src/redux/authApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/api/users', // 👈 backend base URL
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) headers.set('authorization', `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: '/login',
        method: 'POST',
        body: credentials,
      }),
    }),

    updateCredentials: builder.mutation({
      query: (data) => ({
        url: '/update',
        method: 'PUT',
        body: data,
      }),
    }),
  }),
});

export const { useLoginMutation, useUpdateCredentialsMutation } = authApi;
