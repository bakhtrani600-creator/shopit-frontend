import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
  reducerPath: "authApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4000/api/v1/auth",
    credentials: "include",
  }),

  tagTypes: ["User"],

  endpoints: (builder) => ({

    // =========================
    // 🔐 LOGIN
    // =========================
    loginUser: builder.mutation({
      query: (userData) => ({
        url: "/login",
        method: "POST",
        body: userData,
      }),
    }),

    // =========================
    // 🆕 REGISTER
    // =========================
    registerUser: builder.mutation({
      query: (userData) => ({
        url: "/register",
        method: "POST",
        body: userData,
      }),
    }),

  }),
});

// =========================
// ✅ EXPORT HOOKS
// =========================
export const {
  useLoginUserMutation,
  useRegisterUserMutation,
} = authApi;