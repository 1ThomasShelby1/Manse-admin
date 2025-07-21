export const authEndpoints = (builder) => ({
  sendOtp: builder.mutation({
    query: ({ contactNo, isLogin }) => ({
      url: '/admin/auth/login',
      method: 'POST',
      body: { contactNo, isLogin },
    }),
  }),
  verifyOtp: builder.mutation({
    query: ({ contactNo, otp }) => ({
      url: '/admin/auth/verify-otp',
      method: 'POST',
      body: { contactNo, otp, isLogin : true },
    }),
  }),
});
