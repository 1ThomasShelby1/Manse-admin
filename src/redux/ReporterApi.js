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
        approvedFor: data.approvedFor, 
      },
    }),
  }),
  deleteReports: builder.mutation({
    query: (id) => ({
      url: `/reporter/delete/${id}`,
      method: "DELETE",
    }),
  }),
});
