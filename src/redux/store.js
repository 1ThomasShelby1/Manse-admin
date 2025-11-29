// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";

// APIs
import { authApi } from "./AuthApi.js";
import { officialsApi } from "./officialsApi";
import { complaintsApi } from "./complaintsApi";

// Slices
import authReducer from "./authSlice";
import { eventsApi } from "./EventsApi.js";

export const store = configureStore({
  reducer: {
    // API reducers
    [authApi.reducerPath]: authApi.reducer,
    [officialsApi.reducerPath]: officialsApi.reducer,
    [complaintsApi.reducerPath]: complaintsApi.reducer,
    [eventsApi.reducerPath]: eventsApi.reducer,

    // Normal reducers
    auth: authReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(officialsApi.middleware)
      .concat(complaintsApi.middleware)
      .concat(eventsApi.middleware),
});

export default store;
