// redux/AuthApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { authEndpoints } from './AuthEndpoints';
import { categoryEndpoints } from './CategoryApi';
import { reporterEndpoints } from './ReporterApi';
import { headlineEndpoints } from './HeadlinesApi';
import { notificationEndpoints } from './NotificationApi';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://shubh-prabhat-news-backend.onrender.com',
  }),
  tagTypes: ['Shop', 'Offer', 'Category', 'Headline'],
  endpoints: (builder) => ({
    ...authEndpoints(builder),
    ...categoryEndpoints(builder),
    ...reporterEndpoints(builder),
    ...headlineEndpoints(builder),
    ...notificationEndpoints(builder), // ✅ Add here
    updateSubCategory: builder.mutation({
      query: ({ id, name }) => ({
        url: `/admin/subcategories/update/subcategories/${id}`,
        method: "PUT",
        body: { name },
      }),
    }),
  }),

});

export const {
  useSendOtpMutation,
  useVerifyOtpMutation,
  useAddCategoryMutation,
  useAddSubCategoryMutation,
  useAddNewsMutation,
  useGetAllCategoryQuery,
  useGetAllSubCategoryQuery,
  useGetAllReportersQuery,
  useApproveRejectReporterMutation,
  useGetSubCategoriesByCategoryIdQuery,
  useGetAllNewsQuery,
  useGetAllMainHeadlinesQuery,
  useCreateProductToMainHeadlinesMutation,
  useGetAllLatestNewsProductsQuery,
  useDeleteCategoryMutation,
  useDeleteReportsMutation,
  useDeleteSubCategoryMutation,
  useDeleteAllSubjectsMutation,
  useCreateProductToAddNewsMutation,
  useUpdateHeadlineMutation,
  useUpdateCategoryMutation,
  useUpdateSubCategoryMutation,
  useSendNotificationMutation,
} = authApi;
