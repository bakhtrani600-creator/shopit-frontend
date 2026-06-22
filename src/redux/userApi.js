import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const userApi = createApi({
  reducerPath: "userApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4000/api/v1",
    credentials: "include",
  }),

  tagTypes: ["User"],

  endpoints: (builder) => ({

    // =========================
    // GET LOGGED IN USER
    // =========================
    getMe: builder.query({
      query: () => "/auth/me",
      transformResponse: (res) => res.user,
      providesTags: ["User"],
    }),

    // =========================
    // UPDATE PROFILE
    // =========================
    updateProfile: builder.mutation({
      query: (data) => ({
        url: "/me/update",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),

    // =========================
    // UPLOAD AVATAR
    // =========================
    uploadAvatar: builder.mutation({
      query: (formData) => ({
        url: "/me/upload-avatar",
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["User"],
    }),

    // =========================
    // UPDATE PASSWORD
    // =========================
    updatePassword: builder.mutation({
      query: (passwordData) => ({
        url: "/password/update",
        method: "PUT",
        body: passwordData,
      }),
      invalidatesTags: ["User"],
    }),

    // =========================
    // FORGOT PASSWORD
    // =========================
    forgotPassword: builder.mutation({
      query: (email) => ({
        url: "/auth/password/forgot",
        method: "POST",
        body: email,
      }),
    }),

    // =========================
    // RESET PASSWORD
    // =========================
    resetPassword: builder.mutation({
      query: ({ token, data }) => ({
        url: `/auth/password/reset/${token}`,
        method: "PUT",
        body: data,
      }),
    }),

    // =========================
    // 👥 ADMIN: GET ALL USERS
    // =========================
    getAdminUsers: builder.query({
      query: () => "/auth/admin/users",
      providesTags: ["User"],
    }),

    // =========================
    // 🗑 ADMIN: DELETE USER
    // =========================
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/auth/admin/user/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
    // ADMIN: GET SINGLE USER
getUserDetails: builder.query({
  query: (id) => `/auth/admin/user/${id}`,
  providesTags: ["User"],
}),

// ADMIN: UPDATE USER
updateUser: builder.mutation({
  query: ({ id, body }) => ({
    url: `/auth/admin/user/${id}`,
    method: "PUT",
    body,
  }),
  invalidatesTags: ["User"],
}),
  }),
});

// =========================
// EXPORT HOOKS
// =========================
export const {
  useGetMeQuery,
  useUpdateProfileMutation,
  useUploadAvatarMutation,
  useUpdatePasswordMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useGetAdminUsersQuery,
  useDeleteUserMutation,
  useGetUserDetailsQuery,
useUpdateUserMutation,
} = userApi;