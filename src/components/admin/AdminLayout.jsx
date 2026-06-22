import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./admin.css";

const AdminLayout = () => {
  return (
    <div className="admin-container">
      {/* Sidebar */}
      <div className="admin-sidebar">
        <h3>Admin Panel</h3>

        <Link to="/admin/dashboard">📊 Dashboard</Link>

        <Link to="/admin/products/new">
          ➕ New Product
        </Link>

        <Link to="/admin/products">
          📦 Products
        </Link>

        <Link to="/admin/orders">
          🛒 Orders
        </Link>

        <Link to="/admin/users">
          👥 Users
        </Link>

       <Link to="/admin/reviews">
  ⭐ Reviews
</Link>
      </div>

      {/* Main Content */}
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;