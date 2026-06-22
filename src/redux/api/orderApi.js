import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const orderApi = createApi({
  reducerPath: "orderApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4000/api/v1",
    credentials: "include",
  }),

  tagTypes: ["Order"],

  endpoints: (builder) => ({

    // =========================
    // CREATE ORDER
    // =========================
    createNewOrder: builder.mutation({
      query: (body) => ({
        url: "/order/new",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Order"],
    }),

    // =========================
    // STRIPE PAYMENT
    // =========================
    createStripeSession: builder.mutation({
      query: (body) => ({
        url: "/payment/process",
        method: "POST",
        body,
      }),
    }),

    // =========================
    // PAYMENT STATUS
    // =========================
    getPaymentStatus: builder.query({
      query: (sessionId) =>
        `/payment/status/${sessionId}`,
    }),

    // =========================
    // SALES DASHBOARD
    // =========================
    getDashboardSales: builder.query({
      query: ({ startDate, endDate }) =>
        `/admin/get-sales?startDate=${startDate}&endDate=${endDate}`,
    }),

    // =========================
    // USER ORDERS
    // =========================
    myOrders: builder.query({
      query: () => "/order/me",
      providesTags: ["Order"],
    }),

    // =========================
    // ADMIN: ALL ORDERS
    // =========================
    getAdminOrders: builder.query({
      query: () => "/order/admin/orders",
      providesTags: ["Order"],
    }),

    // =========================
    // SINGLE ORDER DETAILS
    // =========================
    getOrderDetails: builder.query({
      query: (id) => `/order/${id}`,
      providesTags: ["Order"],
    }),

    // =========================
    // UPDATE ORDER STATUS
    // =========================
    updateOrderStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/order/admin/order/${id}`,
        method: "PUT",
        body: { status },
      }),
      invalidatesTags: ["Order"],
    }),
    deleteOrder: builder.mutation({
  query: (id) => ({
    url: `/order/admin/order/${id}`,
    method: "DELETE",
  }),
  invalidatesTags: ["Order"],
}),
  }),
});

// =========================
// EXPORT HOOKS
// =========================
export const {
  useCreateNewOrderMutation,
  useCreateStripeSessionMutation,
  useGetPaymentStatusQuery,
  useMyOrdersQuery,
  useGetDashboardSalesQuery,
  useGetAdminOrdersQuery,
  useGetOrderDetailsQuery,
  useUpdateOrderStatusMutation,
  useDeleteOrderMutation,
} = orderApi;