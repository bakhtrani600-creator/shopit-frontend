import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useLoginUserMutation } from "../../redux/authApi";
import { setOnlyUser } from "../../redux/features/userSlice";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [loginUser, { isLoading }] = useLoginUserMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser({
        email,
        password,
      }).unwrap();

      console.log("LOGIN SUCCESS:", res);

      // ✅ SAVE AUTH DATA (IMPORTANT FIX)
      localStorage.setItem("token", res.token);
      localStorage.setItem("role", res.user.role);

      // Redux store user
      dispatch(setOnlyUser(res.user));

      toast.success("Login successful!");

      // ✅ REDIRECT BASED ON ROLE
      if (res.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }

    } catch (error) {
      console.log("LOGIN ERROR:", error);
      toast.error(error?.data?.message || "Login failed");
    }
  };

  return (
    <div className="row wrapper">
      <div className="col-10 col-lg-5">
        <form className="shadow rounded bg-body" onSubmit={submitHandler}>
          <h2 className="mb-4">Login</h2>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="btn btn-primary w-100 py-2"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "LOGIN"}
          </button>

          {/* Links */}
          <div className="d-flex justify-content-between mt-3">
            <Link to="/register" className="text-decoration-none">
              New User?
            </Link>

            <Link to="/password/forgot" className="text-decoration-none">
              Forgot Password?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;