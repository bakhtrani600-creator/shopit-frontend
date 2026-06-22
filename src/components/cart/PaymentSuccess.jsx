import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { clearCart } from "../../redux/features/CartSlice";
import { useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(clearCart());

    setTimeout(() => {
      navigate("/me/orders");
    }, 2000);
  }, [dispatch, navigate]);

  return (
    <div className="container text-center mt-5">
      <h2>Payment Successful 🎉</h2>
      <p>Redirecting to your orders...</p>
    </div>
  );
};

export default PaymentSuccess;