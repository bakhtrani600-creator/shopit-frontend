import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";

import CheckoutSteps from "./CheckoutSteps";
import { clearCart } from "../../redux/features/CartSlice";

import {
  useCreateNewOrderMutation,
  useCreateStripeSessionMutation,
} from "../../redux/api/orderApi";

const PaymentMethod = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [method, setMethod] = useState("COD");
  const [processing, setProcessing] = useState(false);

  const { cartItems, shippingInfo } = useSelector(
    (state) => state.cart
  );

  // ✅ SAFE USER ACCESS (IMPORTANT FIX)
  const user = useSelector((state) => state.auth?.user);

  const [createNewOrder, { isLoading }] = useCreateNewOrderMutation();
  const [createStripeSession] = useCreateStripeSessionMutation();

  const itemsPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const shippingPrice = itemsPrice > 200 ? 0 : 25;
  const taxPrice = Number((itemsPrice * 0.15).toFixed(2));
  const totalPrice = Number(
    itemsPrice + shippingPrice + taxPrice
  );

  const submitHandler = async (e) => {
    e.preventDefault();

    if (processing || isLoading) return;

    setProcessing(true);

    try {
      if (!cartItems.length) {
        toast.error("Cart is empty");
        return;
      }

      if (
        !shippingInfo?.address ||
        !shippingInfo?.city ||
        !shippingInfo?.phoneNo ||
        !shippingInfo?.postalCode ||
        !shippingInfo?.country
      ) {
        toast.error("Complete shipping information first");
        return;
      }

      const orderItems = cartItems.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        image: item.image,
        price: item.price,
        product:
          item.productId ||
          item._id ||
          item.id ||
          item.product?._id,
      }));

      // ==========================
      // COD ORDER
      // ==========================
      if (method === "COD") {
        await createNewOrder({
          shippingInfo,
          orderItems,
          itemsPrice,
          shippingPrice,
          taxPrice,
          totalPrice,
          paymentMethod: "COD",
          paymentInfo: {
            status: "Not Paid",
          },
        }).unwrap();

        dispatch(clearCart());

        toast.success("Order placed successfully 🎉");

        navigate("/me/orders");
        return;
      }

      // ==========================
      // STRIPE PAYMENT
      // ==========================
      const res = await createStripeSession({
        orderItems,
        shippingInfo,

        // ✅ SAFE USER ID FIX
        userId: user?._id || "",

        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice,
        paymentMethod: "Card",
      }).unwrap();

      if (!res?.url) {
        toast.error("Failed to create Stripe session");
        return;
      }

      window.location.href = res.url;
    } catch (error) {
      console.log(error);

      toast.error(
        error?.data?.message || "Something went wrong"
      );
    } finally {
      setProcessing(false);
    }
  };

  return (
    <>
      <CheckoutSteps shipping confirmOrder payment />

      <div className="row wrapper justify-content-center">
        <div className="col-10 col-lg-5">
          <form
            className="shadow rounded bg-body p-4"
            onSubmit={submitHandler}
          >
            <h2 className="mb-4 text-center">
              Select Payment Method
            </h2>

            <div className="form-check mb-3">
              <input
                className="form-check-input"
                type="radio"
                name="payment"
                value="COD"
                checked={method === "COD"}
                onChange={(e) => setMethod(e.target.value)}
              />
              <label>Cash on Delivery</label>
            </div>

            <div className="form-check mb-4">
              <input
                className="form-check-input"
                type="radio"
                name="payment"
                value="Card"
                checked={method === "Card"}
                onChange={(e) => setMethod(e.target.value)}
              />
              <label>Card - VISA / MasterCard</label>
            </div>

            <button
              type="submit"
              className="btn py-2 w-100 checkout-btn"
              disabled={processing || isLoading}
            >
              {processing || isLoading
                ? "PROCESSING..."
                : "CONTINUE"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default PaymentMethod;