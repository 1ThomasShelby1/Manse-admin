export const categoryEndpoints = (builder) => ({
  addCategory: builder.mutation({
    query: (formData) => ({
      url: '/admin/categories/add',
      method: 'POST',
      body: formData,
    }),
    invalidatesTags: ['Category'],
  }),
  addSubCategory: builder.mutation({
    query: (formData) => ({
      url: '/admin/subcategories/addSubcategory',
      method: 'POST',
      body: formData,
    }),
    invalidatesTags: ['Category'],
  }),
  addNews: builder.mutation({
    query: (formData) => ({
      url: '/admin/subcategories/addproduct',
      method: 'POST',
      body: formData,
    }),
    invalidatesTags: ['Category'],
  }),
  getAllSubCategory: builder.query({
    query: () => '/admin/subcategories/getall',
    providesTags: ['Category'],
  }),
  getAllCategory: builder.query({
    query: () => '/admin/categories/getall',
    providesTags: ['Category'],
  }),
  getAllNews: builder.query({
    query: () => '/admin/subcategories/getallappovedNews',
    providesTags: ['Category'],
  }),
  getSubCategoriesByCategoryId: builder.query({
    query: (categoryId) => `/admin/subcategories/service/${categoryId}`,
  }),
  deleteCategory: builder.mutation({
    query: (id) => ({
      url: `/admin/categories/delete/${id}`,
      method: 'DELETE',
    }),
    invalidatesTags: ['Category'],
  }),
  deleteSubCategory: builder.mutation({
    query: (productId) => ({
      url: `/admin/subcategories/${productId}`,
      method: 'DELETE',
    }),
    invalidatesTags: ['Category'],
  }),
  deleteAllSubjects: builder.mutation({
    query: (subCategoryId) => ({
      url: `/admin/subcategories/subcategories/${subCategoryId}`,
      method: 'DELETE',
    }),
    invalidatesTags: ['Category'],
  }),
  updateCategory: builder.mutation({
    query: ({ id,formData }) => ({
      url: `/admin/categories/update/${id}`,
      method: 'PUT',
      body: formData,      
    }),
  }),
});
