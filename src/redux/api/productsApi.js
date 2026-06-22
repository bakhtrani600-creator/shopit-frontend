import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL =
  process.env.NODE_ENV === "production"
    ? "/api/v1"
    : "http://localhost:4000/api/v1";

export const productsApi = createApi({
  reducerPath: "productsApi",

  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    credentials: "include",
    prepareHeaders: (headers) => {
      headers.set("Accept", "application/json");
      return headers;
    },
  }),

  tagTypes: ["Products", "Reviews"],

  endpoints: (builder) => ({
    // =========================
    // PRODUCTS (USER)
    // =========================
    getProducts: builder.query({
      query: (params) => {
        const queryParams = {
          page: params?.page || 1,
          keyword: params?.keyword || "",
        };

        if (params?.min !== undefined && params?.min !== "") {
          queryParams["price[gte]"] = params.min;
        }

        if (params?.max !== undefined && params?.max !== "") {
          queryParams["price[lte]"] = params.max;
        }

        if (params?.category) {
          queryParams.category = params.category;
        }

        if (params?.ratings) {
          queryParams["ratings[gte]"] = params.ratings;
        }

        return {
          url: "/products",
          params: queryParams,
        };
      },
      providesTags: ["Products"],
    }),

    // =========================
    // PRODUCT DETAILS
    // =========================
    getProductDetails: builder.query({
      query: (id) => `/products/${id}`,
      providesTags: ["Products"],
    }),

    // =========================
    // CAN REVIEW
    // =========================
    canReviewProduct: builder.query({
      query: (productId) =>
        `/products/can-review/${productId}`,
    }),

    // =========================
    // ADD REVIEW
    // =========================
    addReview: builder.mutation({
      query: ({ productId, rating, comment }) => ({
        url: "/products/review",
        method: "POST",
        body: {
          productId,
          rating,
          comment,
        },
      }),
      invalidatesTags: ["Products", "Reviews"],
    }),

    // =========================
    // CREATE PRODUCT
    // =========================
    createProduct: builder.mutation({
      query: (newProduct) => ({
        url: "/products/admin/product/new",
        method: "POST",
        body: newProduct,
      }),
      invalidatesTags: ["Products"],
    }),

    // =========================
    // GET ADMIN PRODUCTS
    // =========================
    getAdminProducts: builder.query({
      query: () => "/products/admin/products",
      providesTags: ["Products"],
    }),

    // =========================
    // UPDATE PRODUCT
    // =========================
    updateProduct: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/products/admin/product/${id}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["Products"],
    }),

    // =========================
    // DELETE PRODUCT
    // =========================
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/products/admin/product/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Products"],
    }),

    // =========================
    // UPLOAD PRODUCT IMAGE
    // =========================
    uploadProductImage: builder.mutation({
      query: ({ id, image }) => {
        const formData = new FormData();
        formData.append("image", image);

        return {
          url: `/products/admin/product/${id}/upload-image`,
          method: "PUT",
          body: formData,
        };
      },
      invalidatesTags: ["Products"],
    }),

    // =========================
    // DELETE PRODUCT IMAGE
    // =========================
    deleteProductImage: builder.mutation({
      query: ({ productId, imageId }) => ({
        url: `/products/admin/product/${productId}/image/${imageId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Products"],
    }),

    // =========================
    // GET ADMIN REVIEWS
    // =========================
    getAdminReviews: builder.query({
      query: (productId) =>
        `/products/reviews?productId=${productId}`,
      providesTags: ["Reviews"],
    }),

    // =========================
    // DELETE REVIEW
    // =========================
    deleteReview: builder.mutation({
      query: ({ productId, id }) => ({
        url: `/products/reviews?productId=${productId}&id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Reviews"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductDetailsQuery,
  useAddReviewMutation,
  useCanReviewProductQuery,

  useGetAdminProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,

  useUploadProductImageMutation,
  useDeleteProductImageMutation,

  useGetAdminReviewsQuery,
  useDeleteReviewMutation,
} = productsApi;