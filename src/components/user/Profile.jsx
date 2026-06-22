import React from "react";
import { useSelector } from "react-redux";
import UserLayout from "../../layout/UserLayout";

const Profile = () => {
  const { user, loading } = useSelector((state) => state.user);

  // Show loading message while user data is loading
  if (loading) {
    return (
      <UserLayout>
        <div className="text-center mt-5">
          <h3>Loading Profile...</h3>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="row justify-content-around mt-5 user-info">

        {/* Avatar Section */}
        <div className="col-12 col-md-3 text-center">
          <figure className="avatar avatar-profile">
            <img
              className="rounded-circle img-fluid"
              src={
                user?.avatar?.url
                  ? user.avatar.url
                  : "/images/default_avatar.jpg"
              }
              alt="Profile"
              onError={(e) => {
                // Prevent infinite image loading loop
                e.target.onerror = null;
                e.target.src = "/images/default_avatar.jpg";
              }}
            />
          </figure>
        </div>

        {/* User Details Section */}
        <div className="col-12 col-md-5">

          <h4>Full Name</h4>
          <p>{user?.name || "No Name"}</p>

          <h4>Email Address</h4>
          <p>{user?.email || "No Email"}</p>

          <h4>Joined On</h4>
          <p>
            {user?.createdAt
              ? new Date(user.createdAt).toDateString()
              : "No Date"}
          </p>

        </div>

      </div>
    </UserLayout>
  );
};

export default Profile;