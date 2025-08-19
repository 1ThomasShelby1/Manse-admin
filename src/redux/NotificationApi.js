
export const notificationEndpoints = (builder) => ({
  sendNotification: builder.mutation({
    query: (formData) => ({
      url: 'https://notification-bar.onrender.com/send-notification',
      method: 'POST',
      body: formData,
      formData: true,
    }),
  }),
});
