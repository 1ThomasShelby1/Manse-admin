import { configureStore } from '@reduxjs/toolkit';
import { authApi } from './AuthApi';
import { blogApi } from './BlogApi';
import { userApi } from './UserApi';
import { newsApi } from './NewsApi';
import { epdfApi } from './AddEPdfAPI'; 

export const store = configureStore({
  reducer: {
    [blogApi.reducerPath]: blogApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [newsApi.reducerPath]: newsApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [epdfApi.reducerPath]: epdfApi.reducer, // <-- add epdfApi reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(blogApi.middleware)
      .concat(userApi.middleware)
      .concat(newsApi.middleware)
      .concat(epdfApi.middleware), // <-- add epdfApi middleware
});
