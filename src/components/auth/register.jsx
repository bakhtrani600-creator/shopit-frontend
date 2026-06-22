import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useRegisterUserMutation } from "../../redux/authApi";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [registerUser, { isLoading }] =
    useRegisterUserMutation();

  const submitHandler = async (e) => {
    e.preventDefault();

    console.log("REGISTER BUTTON CLICKED");

    try {
      const res = await registerUser({
        name,
        email,
        password,
      }).unwrap();

      console.log("REGISTER SUCCESS RESPONSE:", res);

      toast.success("User registered successfully!");

      navigate("/login");
    } catch (error) {
      console.log("REGISTER ERROR:", error);
      console.log("ERROR DATA:", error?.data);

      toast.error(
        error?.data?.message ||
          "Registration failed. Please try again."
      );
    }
  };

  return (
    <div className="row wrapper">
      <div className="col-10 col-lg-5">
        <form
          className="shadow rounded bg-body"
          onSubmit={submitHandler}
        >
          <h2 className="mb-4">Register</h2>

          {/* Name */}
          <div className="mb-3">
            <label
              htmlFor="name_field"
              className="form-label"
            >
              Name
            </label>

            <input
              type="text"
              id="name_field"
              className="form-control"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label
              htmlFor="email_field"
              className="form-label"
            >
              Email
            </label>

            <input
              type="email"
              id="email_field"
              className="form-control"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label
              htmlFor="password_field"
              className="form-label"
            >
              Password
            </label>

            <input
              type="password"
              id="password_field"
              className="form-control"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />
          </div>

          {/* Submit */}
          <button
            id="register_button"
            type="submit"
            className="btn w-100 py-2"
            disabled={isLoading}
          >
            {isLoading ? "Registering..." : "REGISTER"}
          </button>

          {/* Login Link */}
          <div className="mt-3 text-end">
            <Link to="/login">
              Already have an account?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;