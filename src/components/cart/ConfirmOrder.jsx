import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CheckoutSteps from "./CheckoutSteps";

const ConfirmOrder = () => {
  const { cartItems, shippingInfo } = useSelector((state) => state.cart);

  // 🟢 GET USER NAME FROM AUTH (SAFE)
  const user = useSelector((state) => state.user?.user);
  const itemsPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const shippingPrice = itemsPrice > 200 ? 0 : 25;

  const taxPrice = Number((0.15 * itemsPrice).toFixed(2));

  const totalPrice = (itemsPrice + shippingPrice + taxPrice).toFixed(2);

  const address = `${shippingInfo?.address || ""}, ${
    shippingInfo?.city || ""
  }, ${shippingInfo?.postalCode || ""}, ${
    shippingInfo?.country || ""
  }`;

  return (
    <>
      <CheckoutSteps shipping confirmOrder />

      <div className="row d-flex justify-content-between">
        {/* SHIPPING INFO + CART ITEMS */}
        <div className="col-12 col-lg-8 mt-5 order-confirm">
          <h4 className="mb-3">Shipping Info</h4>

          {/* 🟢 USER NAME ADDED HERE */}
          <p>
            <b>Name:</b> {user?.name || "Guest User"}
          </p>

          <p>
            <b>Phone:</b> {shippingInfo?.phoneNo}
          </p>

          <p className="mb-4">
            <b>Address:</b> {address}
          </p>

          <hr />

          <h4 className="mt-4">Your Cart Items:</h4>

          <hr />

          {cartItems.length === 0 ? (
            <h5>Your cart is empty</h5>
          ) : (
            cartItems.map((item) => (
              <div className="cart-item my-1" key={item.productId}>
                <div className="row align-items-center">
                  <div className="col-4 col-lg-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      height="45"
                      width="65"
                    />
                  </div>

                  <div className="col-5 col-lg-6">
                    <Link to={`/product/${item.productId}`}>
                      {item.name}
                    </Link>
                  </div>

                  <div className="col-4 col-lg-4 mt-4 mt-lg-0">
                    <p>
                      {item.quantity} x Rs {item.price} ={" "}
                      <b>
                        Rs {(item.quantity * item.price).toFixed(2)}
                      </b>
                    </p>
                  </div>
                </div>

                <hr />
              </div>
            ))
          )}
        </div>

        {/* ORDER SUMMARY */}
        <div className="col-12 col-lg-3 my-4">
          <div id="order_summary">
            <h4>Order Summary</h4>

            <hr />

            <p>
              Subtotal:
              <span className="float-end">
                Rs {itemsPrice.toFixed(2)}
              </span>
            </p>

            <p>
              Shipping:
              <span className="float-end">
                Rs {shippingPrice.toFixed(2)}
              </span>
            </p>

            <p>
              Tax:
              <span className="float-end">
                Rs {taxPrice.toFixed(2)}
              </span>
            </p>

            <hr />

            <p>
              <strong>
                Total:
                <span className="float-end">Rs {totalPrice}</span>
              </strong>
            </p>

            <hr />

            <Link
              to="/payment"
              id="checkout_btn"
              className="checkout-btn w-100 text-center d-block"
              style={{
                textDecoration: "none",
                padding: "10px",
              }}
            >
              Proceed To Payment
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmOrder;