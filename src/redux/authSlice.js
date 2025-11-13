// src/redux/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

const token = localStorage.getItem('token');
const email = localStorage.getItem('email');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: token || null,
    email: email || null,
  },
  reducers: {
    setCredentials: (state, action) => {
      const { token, email } = action.payload;
      state.token = token;
      state.email = email;
      localStorage.setItem('token', token);
      localStorage.setItem('email', email);
    },
    logout: (state) => {
      state.token = null;
      state.email = null;
      localStorage.removeItem('token');
      localStorage.removeItem('email');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
