import React, { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useParams } from "react-router-dom";
import { useGetOrderDetailsQuery } from "../../redux/api/orderApi";
import "./Invoice.css";

const Invoice = () => {
  const { id } = useParams();
  const invoiceRef = useRef();

  const { data } = useGetOrderDetailsQuery(id);
  const order = data?.order;

  // ==========================
  // DOWNLOAD PDF
  // ==========================
  const downloadInvoice = async () => {
    const element = invoiceRef.current;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const imgWidth = 210;
    const pageHeight = 297;

    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`invoice-${order?._id || "order"}.pdf`);
  };

  if (!order) return <h3>Loading Invoice...</h3>;

  return (
    <div className="container my-5 order-invoice">

      {/* BUTTON */}
      <div className="text-center mb-4 no-print">
        <button onClick={downloadInvoice} className="btn btn-success">
          Download Invoice
        </button>
      </div>

      {/* INVOICE */}
      <div ref={invoiceRef} className="invoice-bg p-4 border bg-white">

        {/* LOGO */}
        <div id="logo">
          <img src="/images/shopit_logo.png" alt="ShopIT Logo" />
        </div>

        {/* HEADER */}
        <div className="d-flex justify-content-between border-bottom pb-3">
          <div>
            <h3>ShopIT Invoice</h3>
            <p>Karachi, Pakistan</p>
          </div>

          <div>
            <h4>INVOICE</h4>
            <p><b>ID:</b> {order._id}</p>
            <p><b>Status:</b> {order.orderStatus}</p>
          </div>
        </div>

        {/* CUSTOMER INFO */}
        <div className="mt-3">
          <p><b>Name:</b> {order.user?.name}</p>
          <p><b>Email:</b> {order.user?.email}</p>
          <p><b>Phone:</b> {order.shippingInfo?.phoneNo}</p>
          <p>
            <b>Address:</b>{" "}
            {order.shippingInfo?.address}, {order.shippingInfo?.city},{" "}
            {order.shippingInfo?.country}
          </p>
          <p><b>Date:</b> {new Date(order.createdAt).toLocaleDateString()}</p>
          <p><b>Payment:</b> {order.paymentInfo?.status}</p>
        </div>

        {/* TABLE */}
        <table className="table table-bordered mt-4">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {order.orderItems?.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>${item.price}</td>
                <td>{item.quantity}</td>
                <td>${item.price * item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* TOTALS */}
        <div className="text-end mt-3">
          <p><b>Items:</b> ${order.itemsPrice}</p>
          <p><b>Shipping:</b> ${order.shippingPrice}</p>
          <p><b>Tax:</b> ${order.taxPrice}</p>
          <h5><b>Total:</b> ${order.totalPrice}</h5>
        </div>

        {/* FOOTER */}
        <div className="text-center mt-4 text-muted">
          Thank you for shopping with us ❤️
        </div>

      </div>
    </div>
  );
};

export default Invoice;