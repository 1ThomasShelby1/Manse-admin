export const reporterEndpoints = (builder) => ({
  getAllReporters: builder.query({
    query: () => '/reporter/auth/all',
    providesTags: ['Category'],
  }),
  approveRejectReporter: builder.mutation({
    query: (data) => ({
      url: `/reporter/auth/approve/${data.id}`,
      method: 'PATCH',
      body: {
        status: data.status,
        approvedFor: data.approvedFor, // ✅ must match backend expectation
      },
    }),
  }),
  deleteReports: builder.mutation({
    query: (id) => ({
      url: `/reporter/auth/delete/${id}`,
      method: "DELETE",
    }),
  }),
});
