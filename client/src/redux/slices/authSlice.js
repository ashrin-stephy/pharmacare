import { createSlice } from '@reduxjs/toolkit';

const token = localStorage.getItem('pharmacare_token');
const user = localStorage.getItem('pharmacare_user');

const initialState = {
  token: token || null,
  user: user ? JSON.parse(user) : null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authRequest(state) {
      state.loading = true;
      state.error = null;
    },
    authSuccess(state, action) {
      state.loading = false;
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem('pharmacare_token', action.payload.token);
      localStorage.setItem('pharmacare_user', JSON.stringify(action.payload.user));
    },
    authFail(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    logout(state) {
      state.loading = false;
      state.token = null;
      state.user = null;
      state.error = null;
      localStorage.removeItem('pharmacare_token');
      localStorage.removeItem('pharmacare_user');
    },
  },
});

export const { authRequest, authSuccess, authFail, logout } = authSlice.actions;
export default authSlice.reducer;
