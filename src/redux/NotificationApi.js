
export const notificationEndpoints = (builder) => ({
  sendNotification: builder.mutation({
    query: (formData) => ({
      url: 'https://shubh-prabhat-news-backend.onrender.com',
      method: 'POST',
      body: formData,
      formData: true,
    }),
  }),
});
