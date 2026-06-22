import React from "react";
import { Routes, Route } from "react-router-dom";

import AdminLayout from "../admin/AdminLayout";
import Dashboard from "../admin/Dashboard";
import ListProducts from "../admin/ListProducts";
import ProtectedRoute from "../auth/ProtectedRoute";
import NewProduct from "../admin/NewProduct";
import UploadImages from "../admin/UploadImages";
import ListOrders from "../admin/ListOrders";
import ProcessOrder from "../admin/ProcessOrder";
import ListUsers from "../admin/ListUsers";
import UpdateUser from "../admin/UpdateUser";
import ListReviews from "../admin/ListReviews";

const AdminRoutes = () => {
  return (
    <Routes>
      {/* =========================
          PROTECTED ADMIN LAYOUT
      ========================= */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* =========================
            DASHBOARD
        ========================= */}
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />

        {/* =========================
            PRODUCTS
        ========================= */}
        <Route path="products" element={<ListProducts />} />
        <Route path="products/new" element={<NewProduct />} />
        <Route path="product/upload/:id" element={<UploadImages />} />

        {/* =========================
            ORDERS
        ========================= */}
        <Route path="orders" element={<ListOrders />} />
        <Route path="order/:id" element={<ProcessOrder />} />

        {/* =========================
            USERS
        ========================= */}
        <Route path="users" element={<ListUsers />} />
        <Route path="user/:id" element={<UpdateUser />} />

        {/* =========================
            REVIEWS
        ========================= */}
        <Route path="reviews" element={<ListReviews />} />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;