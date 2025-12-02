import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const complaintsApi = createApi({
  reducerPath: "complaintsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/complaints",
  }),

  tagTypes: ["Complaints"],

  endpoints: (builder) => ({

    submitComplaint: builder.mutation({
      query: (data) => ({
        url: "/",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Complaints"],
    }),

    getAllComplaints: builder.query({
      query: () => "/all",
      providesTags: ["Complaints"],
    }),

    getPendingComplaints: builder.query({
      query: () => "/pending",
      providesTags: ["Complaints"],
    }),

    getSolvedComplaints: builder.query({
      query: () => "/solved",
      providesTags: ["Complaints"],
    }),

    // ⭐ NEW — correct assign endpoint
    assignComplaint: builder.mutation({
      query: ({ id, assignedTo, remark }) => ({
        url: `/assign/${id}`,
        method: "PUT",
        body: { assignedTo, remark },
      }),
      invalidatesTags: ["Complaints"],
    }),

    updateComplaintStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Complaints"],
    }),

    // in complaintsApi
    getAssignedComplaints: builder.query({
      query: (officialId) => `assigned/${officialId}`,
      providesTags: ["Complaints"],
    }),

  }),
});

export const {
  useSubmitComplaintMutation,
  useGetAllComplaintsQuery,
  useGetPendingComplaintsQuery,
  useGetSolvedComplaintsQuery,
  useAssignComplaintMutation,
  useUpdateComplaintStatusMutation,
  useGetAssignedComplaintsQuery,
} = complaintsApi;
