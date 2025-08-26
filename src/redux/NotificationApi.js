
export const notificationEndpoints = (builder) => ({
  sendNotification: builder.mutation({
    query: (formData) => ({
      url: 'https://api.shubhprabhat.co.in',
      method: 'POST',
      body: formData,
      formData: true,
    }),
  }),
});
