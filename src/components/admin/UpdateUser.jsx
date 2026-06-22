import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  useGetUserDetailsQuery,
  useUpdateUserMutation,
} from "../../redux/userApi";

const UpdateUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useGetUserDetailsQuery(id);

  const [updateUser, { isLoading: updating }] =
    useUpdateUserMutation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");

  useEffect(() => {
    if (data?.user) {
      setName(data.user.name);
      setEmail(data.user.email);
      setRole(data.user.role);
    }
  }, [data]);

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await updateUser({
        id,
        body: {
          name,
          email,
          role,
        },
      }).unwrap();

      toast.success("User updated successfully");

      navigate("/admin/users");
    } catch (error) {
      toast.error(
        error?.data?.message || "Failed to update user"
      );
    }
  };

  if (isLoading) {
    return (
      <h3 className="text-center mt-5">
        Loading User...
      </h3>
    );
  }

  return (
    <div className="row wrapper">
      <div className="col-10 col-lg-8">
        <form
          className="shadow-lg p-4 bg-white"
          onSubmit={submitHandler}
        >
          <h2 className="mb-4">Update User</h2>

          <div className="mb-3">
            <label
              htmlFor="name_field"
              className="form-label"
            >
              Name
            </label>

            <input
              type="text"
              id="name_field"
              className="form-control"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />
          </div>

          <div className="mb-3">
            <label
              htmlFor="email_field"
              className="form-label"
            >
              Email
            </label>

            <input
              type="email"
              id="email_field"
              className="form-control"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />
          </div>

          <div className="mb-3">
            <label
              htmlFor="role_field"
              className="form-label"
            >
              Role
            </label>

            <select
              id="role_field"
              className="form-select"
              value={role}
              onChange={(e) =>
                setRole(e.target.value)
              }
            >
              <option value="user">
                User
              </option>

              <option value="admin">
                Admin
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-warning w-100 py-2"
            disabled={updating}
          >
            {updating
              ? "Updating..."
              : "Update User"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateUser;