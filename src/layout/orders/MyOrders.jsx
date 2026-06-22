import React, { useEffect } from "react";
import {
  MDBContainer,
  MDBTable,
  MDBTableHead,
  MDBTableBody,
  MDBBadge,
  MDBSpinner,
} from "mdb-react-ui-kit";

import { useMyOrdersQuery } from "../../redux/api/orderApi";
import { Link } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faFileInvoice } from "@fortawesome/free-solid-svg-icons";

const MyOrders = () => {
  const {
    data,
    isLoading,
    error,
    refetch, // 🔥 IMPORTANT FIX
  } = useMyOrdersQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const orders = data?.orders || [];

  // 🔥 FORCE REFRESH (IMPORTANT for Stripe webhook orders)
  useEffect(() => {
    refetch();
  }, [refetch]);

  if (isLoading) {
    return (
      <MDBContainer className="text-center my-5">
        <MDBSpinner />
      </MDBContainer>
    );
  }

  if (error) {
    return (
      <MDBContainer className="text-center my-5">
        <h5>Error loading orders</h5>
      </MDBContainer>
    );
  }

  return (
    <MDBContainer className="my-5">
      <h3 className="mb-4">My Orders</h3>

      <MDBTable striped hover responsive>
        <MDBTableHead>
          <tr>
            <th>Order ID</th>
            <th>Status</th>
            <th>Items</th>
            <th>Total Price</th>
            <th>Payment</th>
            <th>Action</th>
          </tr>
        </MDBTableHead>

        <MDBTableBody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">
                No Orders Found
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr key={order?._id}>
                <td>{order?._id}</td>

                <td>
                  <MDBBadge
                    color={
                      order?.orderStatus === "Delivered"
                        ? "success"
                        : order?.orderStatus === "Shipped"
                        ? "info"
                        : "warning"
                    }
                  >
                    {order?.orderStatus || "Processing"}
                  </MDBBadge>
                </td>

                <td>{order?.orderItems?.length || 0}</td>

                <td>${order?.totalPrice}</td>

                <td>{order?.paymentInfo?.method || order?.paymentMethod}</td>

                <td>
                  <Link
                    to={`/order/${order?._id}`}
                    style={{ marginRight: "15px", color: "#0d6efd" }}
                    title="View Order"
                  >
                    <FontAwesomeIcon icon={faEye} size="lg" />
                  </Link>

                  <Link
                    to={`/invoice/${order?._id}`}
                    style={{ color: "#198754" }}
                    title="Invoice"
                  >
                    <FontAwesomeIcon icon={faFileInvoice} size="lg" />
                  </Link>
                </td>
              </tr>
            ))
          )}
        </MDBTableBody>
      </MDBTable>
      
    </MDBContainer>
  );
};

export default MyOrders;