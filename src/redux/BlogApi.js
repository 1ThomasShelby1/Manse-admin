import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const blogApi = createApi({
  reducerPath: "blogApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://shubh-prabhat-news-backend.onrender.com",
  }),
  endpoints: (builder) => ({
    addBlogByAdmin: builder.mutation({
      query: (formData) => ({
        url: "/admin/offer/addOfferByAdmin",
        method: "POST",
        body: formData,
      }),
    }),
    getAllBlogs: builder.query({
      query: () => ({
        url: "/admin/offer/allOffer",
        method: "GET",
      }),
    }),
    getAllApprovedBlogs: builder.query({
      query: () => ({
        url: "/admin/offer/approved",
        method: "GET",
      }),
    }),
    getAllPendingBlogs: builder.query({
      query: () => ({
        url: "/admin/offer/pending",
        method: "GET",
      }),
    }),
    updateBlogByAdmin: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/admin/offer/update/${id}`,
        method: "PUT",
        body: formData,
      }),
    }),
    deleteBlogByAdmin: builder.mutation({
      query: (id) => ({
        url: `/admin/offer/delete/${id}`,
        method: "DELETE",
      }),
    }),
    approveBlogById: builder.mutation({
      query: (id) => ({
        url: `/admin/offer/approve/${id}`,
        method: "PUT",
      }),
    }),
    rejectBlogById: builder.mutation({
      query: (id) => ({
        url: `/admin/offer/rejected/${id}`,
        method: "PUT",
      }),
    }),
  }),
});

export const {
  useAddBlogByAdminMutation,
  useGetAllBlogsQuery,
  useUpdateBlogByAdminMutation,
  useDeleteBlogByAdminMutation, // ✅ Added this export
  useApproveBlogByIdMutation,
  useRejectBlogByIdMutation,
  useGetAllApprovedBlogsQuery,
  useGetAllPendingBlogsQuery,
} = blogApi;
