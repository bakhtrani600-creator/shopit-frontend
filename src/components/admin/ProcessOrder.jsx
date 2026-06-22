import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  useGetOrderDetailsQuery,
  useUpdateOrderStatusMutation,
} from "../../redux/api/orderApi";

const ProcessOrder = () => {
  const { id } = useParams();

  const { data, isLoading, error, refetch } = useGetOrderDetailsQuery(id);
  const [updateOrderStatus, { isLoading: isUpdating }] =
    useUpdateOrderStatusMutation();

  const [status, setStatus] = useState("");

  if (isLoading) {
    return <h4 className="text-center mt-5">Loading...</h4>;
  }

  if (error) {
    return (
      <h4 className="text-center mt-5 text-danger">
        Error loading order
      </h4>
    );
  }

  const order = data?.order;

  const updateStatusHandler = async () => {
    try {
      await updateOrderStatus({
        id: order._id,
        status,
      }).unwrap();

      toast.success("Order status updated");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Update failed");
    }
  };

  return (
    <div className="container container-fluid">
      <div className="row d-flex justify-content-around">

        {/* LEFT SIDE */}
        <div className="col-12 col-lg-8 order-details">

          <h3 className="mt-5 mb-4">Order Details</h3>

          <table className="table table-striped table-bordered">
            <tbody>
              <tr>
                <th>ID</th>
                <td>{order._id}</td>
              </tr>

              <tr>
                <th>Status</th>
                <td
                  className={
                    order.orderStatus === "Delivered"
                      ? "text-success"
                      : "text-warning"
                  }
                >
                  <b>{order.orderStatus}</b>
                </td>
              </tr>
            </tbody>
          </table>

          {/* SHIPPING INFO */}
          <h3 className="mt-5 mb-4">Shipping Info</h3>

          <table className="table table-striped table-bordered">
            <tbody>
              <tr>
                <th>Name</th>
                <td>{order.user?.name}</td>
              </tr>

              <tr>
                <th>Phone No</th>
                <td>{order.shippingInfo?.phoneNo}</td>
              </tr>

              <tr>
                <th>Address</th>
                <td>
                  {order.shippingInfo?.address},{" "}
                  {order.shippingInfo?.city},{" "}
                  {order.shippingInfo?.country}
                </td>
              </tr>
            </tbody>
          </table>

          {/* PAYMENT INFO */}
          <h3 className="mt-5 mb-4">Payment Info</h3>

          <table className="table table-striped table-bordered">
            <tbody>
              <tr>
                <th>Status</th>
                <td
                  className={
                    order.paymentInfo?.status === "Paid"
                      ? "text-success"
                      : "text-danger"
                  }
                >
                  <b>{order.paymentInfo?.status || "Not Paid"}</b>
                </td>
              </tr>

              <tr>
                <th>Method</th>
                <td>{order.paymentMethod}</td>
              </tr>

              <tr>
                <th>Stripe ID</th>
                <td>{order.paymentInfo?.id || "N/A"}</td>
              </tr>

              <tr>
                <th>Amount</th>
                <td>${order.totalPrice}</td>
              </tr>
            </tbody>
          </table>

          {/* ORDER ITEMS */}
          <h3 className="mt-5 my-4">Order Items</h3>

          <hr />

          {order.orderItems?.map((item, index) => (
            <div className="cart-item my-3" key={index}>
              <div className="row my-2">

                <div className="col-4 col-lg-2">
                  <img
                    src={item.image}
                    alt={item.name}
                    height="45"
                    width="65"
                  />
                </div>

                <div className="col-5 col-lg-5">
                  <p>{item.name}</p>
                </div>

                <div className="col-4 col-lg-2">
                  <p>${item.price}</p>
                </div>

                <div className="col-4 col-lg-3">
                  <p>{item.quantity} Piece(s)</p>
                </div>

              </div>
            </div>
          ))}

          <hr />
        </div>

        {/* RIGHT SIDE */}
        <div className="col-12 col-lg-3 mt-5">

          <h4 className="my-4">Status</h4>

          <div className="mb-3">
            <select
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Select Status</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>

          <button
            className="btn w-100 text-white"
            style={{ backgroundColor: "#e88a10", border: "none" }}
            onClick={updateStatusHandler}
            disabled={isUpdating}
          >
            {isUpdating ? "Updating..." : "Update Status"}
          </button>

          <h4 className="mt-5 mb-3">Order Invoice</h4>

          <button
            className="btn btn-success w-100"
            onClick={() => window.print()}
          >
            <i className="fa fa-print me-2"></i>
            Generate Invoice
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProcessOrder;