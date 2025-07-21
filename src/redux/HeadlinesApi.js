// redux/HeadlinesApi.js
export const headlineEndpoints = (builder) => ({
  getAllMainHeadlines: builder.query({
    query: () => '/admin/subcategories/getAllMainHeadlinesProducts',
    providesTags: ['Headline'],
  }),

  getAllLatestNewsProducts: builder.query({
    query: () => '/admin/subcategories/getAllLatestNewsProducts',
    providesTags: ['Headline'],
  }),

  createProductToMainHeadlines: builder.mutation({
    query: (formData) => ({
      url: '/admin/subcategories/createProductToMainHeadlines',
      method: 'POST',
      body: formData,
    }),
    invalidatesTags: ['Headline'],
  }),
  createProductToAddNews: builder.mutation({
    query: (formData) => ({
      url: '/admin/subcategories/createProductToLatestNews',
      method: 'POST',
      body: formData,
    }),
    invalidatesTags: ['Headline'],
  }),
  UpdateHeadline: builder.mutation({
    query: ({ id, formData }) => ({
      url: `admin/subcategories/${id}`,
      method: 'PUT',
      body: formData,
    }),
  }),
});

