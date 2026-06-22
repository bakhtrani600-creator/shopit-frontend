import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  useGetAdminUsersQuery,
  useDeleteUserMutation,
} from "../../redux/userApi";

const ListUsers = () => {
  const navigate = useNavigate();

  const { data, isLoading, error } = useGetAdminUsersQuery();

  const [deleteUser] = useDeleteUserMutation();

  const deleteHandler = async (id) => {
    try {
      await deleteUser(id).unwrap();
      toast.success("User deleted successfully");
    } catch (err) {
      toast.error(err?.data?.message || "Delete failed");
    }
  };

  if (isLoading) {
    return <h4 className="text-center mt-5">Loading...</h4>;
  }

  if (error) {
    return (
      <h4 className="text-center mt-5 text-danger">
        Error loading users
      </h4>
    );
  }

  return (
    <div className="container-fluid px-4">
      <h3 className="my-3">
        {data?.users?.length || 0} Users
      </h3>

      <div className="table-responsive">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data?.users?.map((user) => (
              <tr key={user._id}>
                <td style={{ fontSize: "12px" }}>
                  {user._id}
                </td>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td>
                  <span
                    className={`badge ${
                      user.role === "admin"
                        ? "bg-success"
                        : "bg-primary"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>

                <td>
                  {/* EDIT */}
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() =>
                      navigate(`/admin/user/${user._id}`)
                    }
                  >
                    ✏️
                  </button>

                  {/* DELETE */}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteHandler(user._id)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}

            {!data?.users?.length && (
              <tr>
                <td colSpan="5" className="text-center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListUsers;