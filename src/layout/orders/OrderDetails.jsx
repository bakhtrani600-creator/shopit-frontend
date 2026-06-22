import React from "react";
import { useParams } from "react-router-dom";
import {
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBTable,
  MDBTableBody,
  MDBBadge,
  MDBBtn,
} from "mdb-react-ui-kit";

import { useGetOrderDetailsQuery } from "../../redux/api/orderApi";
import MetaData from "../../layout/MetaData";

const OrderDetails = () => {
  const { id } = useParams();

  const { data, isLoading, error } = useGetOrderDetailsQuery(id);

  const order = data?.order;

  if (isLoading)
    return <h4 className="text-center mt-5">Loading...</h4>;

  if (error)
    return <h4 className="text-center mt-5">Error loading order</h4>;

  return (
    <MDBContainer className="my-5 order-details">

      {/* ✅ META DATA */}
      <MetaData title={`Order #${order?._id}`} />

      {/* HEADER */}
      <MDBRow className="d-flex justify-content-between align-items-center">
        <MDBCol md="8">
          <h3 className="mb-4">Your Order Details</h3>
        </MDBCol>

        <MDBCol md="4" className="text-end">
          <MDBBtn color="success" href={`/invoice/order/${order?._id}`}>
            🧾 Invoice
          </MDBBtn>
        </MDBCol>
      </MDBRow>

      {/* ORDER INFO */}
      <MDBTable bordered striped>
        <MDBTableBody>
          <tr>
            <th>ID</th>
            <td>{order?._id}</td>
          </tr>

          <tr>
            <th>Status</th>
            <td>
              <MDBBadge color="warning">
                {order?.orderStatus}
              </MDBBadge>
            </td>
          </tr>

          <tr>
            <th>Date</th>
            <td>
              {new Date(order?.createdAt).toLocaleString()}
            </td>
          </tr>
        </MDBTableBody>
      </MDBTable>

      {/* SHIPPING INFO */}
      <h3 className="mt-5 mb-3">Shipping Info</h3>

      <MDBTable bordered striped>
        <MDBTableBody>
            
   <tr>
      <th>User Name</th>
      <td>{order?.user?.name}</td>
    </tr>
          <tr>
            <th>Address</th>
            <td>{order?.shippingInfo?.address}</td>
          </tr>

          <tr>
            <th>City</th>
            <td>{order?.shippingInfo?.city}</td>
          </tr>

          <tr>
            <th>Postal Code</th>
            <td>{order?.shippingInfo?.postalCode}</td>
          </tr>

          <tr>
            <th>Country</th>
            <td>{order?.shippingInfo?.country}</td>
          </tr>

          <tr>
            <th>Phone No</th>
            <td>{order?.shippingInfo?.phoneNo}</td>
          </tr>
        </MDBTableBody>
      </MDBTable>

      {/* PAYMENT INFO */}
      <h3 className="mt-5 mb-3">Payment Info</h3>

      <MDBTable bordered striped>
        <MDBTableBody>
          <tr>
            <th>Status</th>
            <td>
              <MDBBadge color="success">
                {order?.paymentInfo?.status || "PAID"}
              </MDBBadge>
            </td>
          </tr>

          <tr>
            <th>Method</th>
            <td>{order?.paymentMethod}</td>
          </tr>

          <tr>
            <th>Stripe ID</th>
            <td>{order?.paymentInfo?.id}</td>
          </tr>

          <tr>
            <th>Amount Paid</th>
            <td>${order?.totalPrice}</td>
          </tr>
        </MDBTableBody>
      </MDBTable>

      {/* ORDER ITEMS */}
      <h3 className="mt-5 mb-3">Order Items</h3>

      {order?.orderItems?.map((item, index) => (
        <MDBRow
          key={index}
          className="align-items-center mb-3 border p-2"
        >
          {/* IMAGE */}
          <MDBCol md="2">
            <img
              src={item.image}
              alt={item.name}
              height="60"
              width="70"
            />
          </MDBCol>

          {/* NAME */}
          <MDBCol md="5">
            <a href={`/product/${item.product}`}>
              {item.name}
            </a>
          </MDBCol>

          {/* PRICE */}
          <MDBCol md="2">
            <p>${item.price}</p>
          </MDBCol>

          {/* QTY */}
          <MDBCol md="3">
            <p>{item.quantity} Piece(s)</p>
          </MDBCol>
        </MDBRow>
      ))}
    </MDBContainer>
  );
};

export default OrderDetails;