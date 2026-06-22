import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: true,
};

const userSlice = createSlice({
  name: "user",
  initialState,

  reducers: {
    // 🔄 START / STOP LOADING
    setLoading(state, action) {
      state.loading = action.payload;
    },

    // 🔐 LOGIN / REGISTER SUCCESS
    setUser(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token || null;
      state.isAuthenticated = true;
      state.loading = false;
    },

    // 👤 LOAD USER FROM /me (PERSIST LOGIN FIX)
    setOnlyUser(state, action) {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.loading = false;
    },

    // 🚪 LOGOUT
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
    },
  },
});

export const {
  setUser,
  setOnlyUser,
  logout,
  setLoading,
} = userSlice.actions;

export default userSlice.reducer;