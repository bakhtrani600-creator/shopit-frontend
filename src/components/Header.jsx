import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import Search from "../layout/Search";
import "../App.css";

import logo from "../images/shopit_logo.png";
import avatar from "../images/default_avatar.jpg";

import { logout } from "../redux/features/userSlice";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // USER STATE
  const { user } = useSelector((state) => state.user);

  // CART STATE
  const { cartItems } = useSelector((state) => state.cart);

  const cartCount = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  // LOGOUT
  const logoutHandler = () => {
    dispatch(logout());
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar row">

      {/* LOGO */}
      <div className="col-12 col-md-3 ps-5">
        <div className="navbar-brand">
          <Link to="/">
            <img src={logo} alt="ShopIT Logo" />
          </Link>
        </div>
      </div>

      {/* SEARCH */}
      <div className="col-12 col-md-6 mt-2 mt-md-0">
        <Search />
      </div>

      {/* RIGHT SECTION */}
      <div className="col-12 col-md-3 mt-4 mt-md-0 text-center">

        {/* CART */}
        <Link to="/cart" style={{ textDecoration: "none" }}>
          <span id="cart" className="ms-3">Cart</span>
          <span className="ms-1" id="cart_count">
            {cartCount}
          </span>
        </Link>

        {/* USER DROPDOWN */}
        {user?.name ? (
          <div className="ms-4 dropdown d-inline">

            <button
              className="btn dropdown-toggle text-white"
              type="button"
              data-bs-toggle="dropdown"
            >
              <figure className="avatar avatar-nav">
                <img
                  src={user?.avatar || avatar}
                  alt="User"
                  className="rounded-circle"
                />
              </figure>

              <span>{user.name}</span>
            </button>

            <div className="dropdown-menu w-100">

              {/* ADMIN DASHBOARD */}
              {user?.role === "admin" && (
               <Link className="dropdown-item" to="/admin/dashboard">
  Dashboard
</Link>
              )}

              <Link className="dropdown-item" to="/me/orders">
                Orders
              </Link>

              <Link className="dropdown-item" to="/me/profile">
                Profile
              </Link>

              <button
                className="dropdown-item text-danger"
                onClick={logoutHandler}
              >
                Logout
              </button>

            </div>
          </div>
        ) : (
          <Link to="/login" className="btn ms-4" id="login_btn">
            Login
          </Link>
        )}

      </div>
    </nav>
  );
};

export default Header;