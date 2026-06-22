import React from "react";
import { Routes, Route } from "react-router-dom";

/* Pages */
import Home from "../Home";
import ProductDetails from "../product/ProductDetails";

/* Auth */
import Login from "../auth/login";
import Register from "../auth/register";

/* User */
import Profile from "../user/Profile";
import UpdateProfile from "../user/UpdateProfile";
import UploadAvatar from "../user/UploadAvatar";
import UpdatePassword from "../user/UpdatePassword";
import ForgotPassword from "../user/ForgotPassword";
import ResetPassword from "../user/ResetPassword";

/* Cart */
import Cart from "../cart/Cart";
import Shipping from "../cart/Shipping";
import ConfirmOrder from "../cart/ConfirmOrder";
import PaymentMethod from "../cart/PaymentMethod";
import PaymentSuccess from "../cart/PaymentSuccess";

/* Orders */
import MyOrders from "../../layout/orders/MyOrders";
import OrderDetails from "../../layout/orders/OrderDetails";

/* Invoice */
import Invoice from "../invoice/Invoice";

/* Auth Protection */
import ProtectedRoute from "../auth/ProtectedRoute";
import NotFound from "../../layout/NotFound";
const UserRoutes = () => {
  return (
    <Routes>

      {/* ================= HOME ================= */}
      <Route path="/" element={<Home />} />

      {/* ================= PRODUCT ================= */}
      <Route path="/product/:id" element={<ProductDetails />} />

      {/* ================= AUTH ================= */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/password/forgot" element={<ForgotPassword />} />
      <Route path="/password/reset/:token" element={<ResetPassword />} />

      {/* ================= CART ================= */}
      <Route path="/cart" element={<Cart />} />

      {/* ================= USER PROTECTED ================= */}
      <Route
        path="/me/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/me/update-profile"
        element={
          <ProtectedRoute>
            <UpdateProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/me/upload-avatar"
        element={
          <ProtectedRoute>
            <UploadAvatar />
          </ProtectedRoute>
        }
      />

      <Route
        path="/me/update-password"
        element={
          <ProtectedRoute>
            <UpdatePassword />
          </ProtectedRoute>
        }
      />

      {/* ================= CHECKOUT ================= */}
      <Route
        path="/shipping"
        element={
          <ProtectedRoute>
            <Shipping />
          </ProtectedRoute>
        }
      />

      <Route
        path="/confirm-order"
        element={
          <ProtectedRoute>
            <ConfirmOrder />
          </ProtectedRoute>
        }
      />

      <Route
        path="/payment"
        element={
          <ProtectedRoute>
            <PaymentMethod />
          </ProtectedRoute>
        }
      />

      <Route
        path="/payment/success"
        element={
          <ProtectedRoute>
            <PaymentSuccess />
          </ProtectedRoute>
        }
      />

      {/* ================= ORDERS ================= */}
      <Route
        path="/me/orders"
        element={
          <ProtectedRoute>
            <MyOrders />
          </ProtectedRoute>
        }
      />

      <Route
        path="/order/:id"
        element={
          <ProtectedRoute>
            <OrderDetails />
          </ProtectedRoute>
        }
      />

      {/* ================= INVOICE ================= */}
      <Route
        path="/invoice/:id"
        element={
          <ProtectedRoute>
            <Invoice />
          </ProtectedRoute>
        }
      />
<Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default UserRoutes;