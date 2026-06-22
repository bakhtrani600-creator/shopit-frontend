import React from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  useGetAdminOrdersQuery,
  useDeleteOrderMutation,
} from "../../redux/api/orderApi";

const ListOrders = () => {
  const navigate = useNavigate();

  const { data, isLoading, error } = useGetAdminOrdersQuery();
  const [deleteOrder] = useDeleteOrderMutation();

  if (isLoading) {
    return <h4 className="text-center mt-5">Loading...</h4>;
  }

  if (error) {
    return (
      <h4 className="text-center mt-5 text-danger">
        Error loading orders
      </h4>
    );
  }

  const handleDelete = async (id) => {
    try {
      if (!window.confirm("Are you sure you want to delete this order?")) return;

      await deleteOrder(id).unwrap();
      toast.success("Order deleted successfully");
    } catch (err) {
      toast.error(err?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="container-fluid px-4">
      <h3 className="my-3">{data?.orders?.length || 0} Orders</h3>

      <div className="table-responsive">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th>Items</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data?.orders?.map((order) => (
              <tr key={order._id}>
                <td style={{ fontSize: "12px" }}>
                  {order._id}
                </td>

                <td>{order.user?.name || "Deleted User"}</td>

                <td>${order.totalPrice}</td>

                <td>
                  <span
                    className={`badge ${
                      order.orderStatus === "Delivered"
                        ? "bg-success"
                        : order.orderStatus === "Shipped"
                        ? "bg-primary"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {order.orderStatus}
                  </span>
                </td>

                <td>{order.orderItems?.length}</td>

                <td>
                  {/* PROCESS ORDER */}
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() =>
                      navigate(`/admin/order/${order._id}`)
                    }
                  >
                    ✏️
                  </button>

                  {/* DELETE ORDER */}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(order._id)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}

            {!data?.orders?.length && (
              <tr>
                <td colSpan="6" className="text-center">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListOrders;