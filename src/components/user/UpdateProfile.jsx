import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import UserLayout from "../../layout/UserLayout";
import { toast } from "react-toastify";

// ✅ RTK Query mutation (ONLY ONE IMPORT)
import { useUpdateProfileMutation } from "../../redux/userApi";

const UpdateProfile = () => {
  const { user } = useSelector((state) => state.user);

  const navigate = useNavigate();

  // ✅ RTK Query
  const [updateProfile, { isLoading, isSuccess, error }] =
    useUpdateProfileMutation();

  // state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // fill user data
  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  // submit handler
  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = {
      name,
      email,
    };

    try {
      await updateProfile(formData).unwrap();

      toast.success("Profile updated successfully!");

      navigate("/me/profile");
    } catch (err) {
      toast.error(err?.data?.message || "Something went wrong");
    }
  };

  // backup redirect
  useEffect(() => {
    if (isSuccess) {
      navigate("/me/profile");
    }
  }, [isSuccess, navigate]);

  return (
    <UserLayout>
      <div className="row justify-content-center mt-5">

        <div className="col-12 col-md-6">

          <form onSubmit={submitHandler} className="shadow-lg p-4 rounded">

            <h3 className="text-center mb-4">Update Profile</h3>

            {/* Avatar */}
            <div className="text-center mb-4">
              <img
                src={user?.avatar?.url || "/images/default_avatar.jpg"}
                alt="Avatar"
                className="rounded-circle img-fluid"
                width="120"
              />
            </div>

            {/* Name */}
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Button */}
            <button
              type="submit"
             className="btn update-btn w-100"
              disabled={isLoading}
            >
              {isLoading ? "Updating..." : "Update Profile"}
            </button>

            {/* Error */}
            {error && (
              <p className="text-danger mt-3">
                Something went wrong. Please try again.
              </p>
            )}

          </form>

        </div>

      </div>
    </UserLayout>
  );
};

export default UpdateProfile;