import React from "react";
import { Link } from "react-router-dom";

const CheckoutSteps = ({
  shipping,
  confirmOrder,
  payment,
}) => {
  return (
    <div className="checkout-progress d-flex justify-content-center mt-5 row">

      {/* SHIPPING */}
      {shipping ? (
        <Link
          to="/shipping"
          className="float-right mt-2 mt-md-0 col-12 col-md-3 col-lg-2 text-decoration-none"
        >
          <div className="triangle2-active"></div>
          <div className="step active-step">
            Shipping
          </div>
          <div className="triangle-active"></div>
        </Link>
      ) : (
        <div className="float-right mt-2 mt-md-0 col-12 col-md-3 col-lg-2">
          <div className="triangle2-incomplete"></div>
          <div className="step incomplete">
            Shipping
          </div>
          <div className="triangle-incomplete"></div>
        </div>
      )}

      {/* CONFIRM ORDER */}
      {confirmOrder ? (
        <Link
          to="/confirm-order"
          className="float-right mt-2 mt-md-0 col-12 col-md-4 col-lg-3 text-decoration-none"
        >
          <div className="triangle2-active"></div>
          <div className="step active-step">
            Confirm Order
          </div>
          <div className="triangle-active"></div>
        </Link>
      ) : (
        <div className="float-right mt-2 mt-md-0 col-12 col-md-4 col-lg-3">
          <div className="triangle2-incomplete"></div>
          <div className="step incomplete">
            Confirm Order
          </div>
          <div className="triangle-incomplete"></div>
        </div>
      )}

      {/* PAYMENT */}
      {payment ? (
        <Link
          to="/payment"
          className="float-right mt-2 mt-md-0 col-12 col-md-3 col-lg-2 text-decoration-none"
        >
          <div className="triangle2-active"></div>
          <div className="step active-step">
            Payment
          </div>
          <div className="triangle-active"></div>
        </Link>
      ) : (
        <div className="float-right mt-2 mt-md-0 col-12 col-md-3 col-lg-2">
          <div className="triangle2-incomplete"></div>
          <div className="step incomplete">
            Payment
          </div>
          <div className="triangle-incomplete"></div>
        </div>
      )}
    </div>
  );
};

export default CheckoutSteps;