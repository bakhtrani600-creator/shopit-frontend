import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  removeFromCart,
  updateQuantity,
} from "../../redux/features/CartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cartItems } = useSelector((state) => state.cart);

  // 🧮 TOTAL UNITS
  const totalUnits = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  // 💰 TOTAL PRICE
  const totalAmount = cartItems
    .reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    )
    .toFixed(2);

  return (
    <div className="container mt-5">

      <h2 className="mt-5">
        Your Cart: <b>{totalUnits} items</b>
      </h2>

      <div className="row d-flex justify-content-between">

        {/* CART ITEMS */}
        <div className="col-12 col-lg-8">
          <hr />

          {cartItems.length === 0 ? (
            <h4 className="text-center">
              Cart is Empty
            </h4>
          ) : (
            cartItems.map((item) => (
              <div key={item.productId}>

                <div className="cart-item">

                  <div className="row align-items-center">

                    {/* IMAGE */}
                    <div className="col-4 col-lg-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        height="90"
                        width="115"
                        className="img-fluid"
                      />
                    </div>

                    {/* NAME */}
                    <div className="col-5 col-lg-3">
                      <h6>{item.name}</h6>
                    </div>

                    {/* PRICE */}
                    <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                      <p>Rs {item.price}</p>
                    </div>

                    {/* QUANTITY CONTROLS */}
                    <div className="col-4 col-lg-3 mt-4 mt-lg-0">

                      <div className="d-flex align-items-center">

                        {/* MINUS BUTTON */}
                        <button
                          className="btn btn-danger"
                          disabled={item.quantity <= 1}
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                productId: item.productId,
                                quantity: item.quantity - 1,
                              })
                            )
                          }
                        >
                          -
                        </button>

                        {/* QUANTITY */}
                        <input
                          type="number"
                          className="form-control mx-2 text-center"
                          style={{ width: "60px" }}
                          value={item.quantity}
                          readOnly
                        />

                        {/* PLUS BUTTON */}
                        <button
                          className="btn btn-success"
                          disabled={item.quantity >= item.stock}
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                productId: item.productId,
                                quantity: item.quantity + 1,
                              })
                            )
                          }
                        >
                          +
                        </button>

                      </div>

                    </div>

                    {/* DELETE BUTTON */}
                    <div className="col-4 col-lg-1 mt-4 mt-lg-0">

                      <button
                        className="btn btn-danger"
                        onClick={() =>
                          dispatch(removeFromCart(item.productId))
                        }
                      >
                        <i className="fa fa-trash"></i>
                      </button>

                    </div>

                  </div>

                </div>

                <hr />

              </div>
            ))
          )}
        </div>

        {/* ORDER SUMMARY */}
        <div className="col-12 col-lg-3 my-4">

          <div id="order_summary" className="border p-3 rounded shadow-sm">

            <h4>Order Summary</h4>

            <hr />

            <p>
              Subtotal: <span>{totalUnits} Units</span>
            </p>

            <p>
              Est. Total: <span>Rs {totalAmount}</span>
            </p>

            <hr />

            {/* CHECKOUT BUTTON */}
            <button
              className="checkout-btn w-100"
              disabled={cartItems.length === 0}
              onClick={() => navigate("/shipping")}
            >
              Check out
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Cart;