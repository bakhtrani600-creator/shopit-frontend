import React, { useState } from "react";
import { useForgotPasswordMutation } from "../../redux/userApi";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!email) {
      return toast.error("Please enter your email");
    }

    try {
      const res = await forgotPassword({ email }).unwrap();

      toast.success(res?.message || "Reset link sent to email");

      setEmail("");
    } catch (err) {
      toast.error(err?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="row wrapper">
      <div className="col-10 col-lg-5 mx-auto">

        <form
          onSubmit={submitHandler}
          className="shadow rounded bg-body p-4"
        >
          <h2 className="mb-4 text-center">Forgot Password</h2>

          {/* Email Field */}
          <div className="mt-3">
            <label htmlFor="email_field" className="form-label">
              Enter Email
            </label>

            <input
              type="email"
              id="email_field"
              className="form-control"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          {/* Submit Button */}
          <button
            id="forgot_password_button"
            type="submit"
            className="btn btn-primary w-100 py-2 mt-3"
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Send Email"}
          </button>
        </form>

      </div>
    </div>
  );
};

export default ForgotPassword;