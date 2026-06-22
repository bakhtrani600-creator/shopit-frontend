import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const SideMenu = () => {
  const location = useLocation();

  const [activeMenuItem, setActiveMenuItem] = useState(location.pathname);

  const menuItems = [
    { name: "Profile", url: "/me/profile", icon: "fa-user" },
    { name: "Update Profile", url: "/me/update-profile", icon: "fa-pen" },
    { name: "Update Password", url: "/me/update-password", icon: "fa-key" },
    {
  name: "Upload Avatar",
  url: "/me/upload-avatar",
  icon: "fa-image",
}
  ];

  const handleMenuItemClick = (menuItemUrl) => {
    setActiveMenuItem(menuItemUrl);
  };

  return (
    <div className="list-group mt-5 ps-4">
      {menuItems.map((menuItem, index) => (
        <Link
          key={index}
          to={menuItem.url}
          className={`fw-bold list-group-item list-group-item-action ${
            activeMenuItem.includes(menuItem.url) ? "active" : ""
          }`}
          onClick={() => handleMenuItemClick(menuItem.url)}
          aria-current={
            activeMenuItem.includes(menuItem.url) ? "true" : "false"
          }
        >
          <i className={`fa-solid ${menuItem.icon} pe-2`}></i>
          {menuItem.name}
        </Link>
      ))}
    </div>
  );
};

export default SideMenu;