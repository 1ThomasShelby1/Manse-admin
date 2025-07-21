// redux/pdf/AddEPdfAPI.jsx
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const epdfApi = createApi({
  reducerPath: 'epdfApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://shubh-prabhat-news-backend.onrender.com/admin/pdf' }),
  tagTypes: ['EPDF'],
  endpoints: (builder) => ({
    getAllEPdfs: builder.query({
      query: () => 'get', 
      providesTags: ['EPDF'],
    }),

    addEPdf: builder.mutation({
      query: (formData) => ({
        url: 'add',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['EPDF'],
    }),

    deleteEPdf: builder.mutation({
      query: (id) => ({
        url: `delete/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['EPDF'],
    }),

    updateEPdf: builder.mutation({
      query: ({ id, formData }) => ({
        url: `update/${id}`,
        method: 'PUT',
        body: formData,
      }),
      invalidatesTags: ['EPDF'],
    }),
  }),
});

export const {
  useGetAllEPdfsQuery,
  useAddEPdfMutation,
  useDeleteEPdfMutation,
  useUpdateEPdfMutation,
} = epdfApi;
