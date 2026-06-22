import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getNames } from "country-list";
import { saveShippingInfo } from "../../redux/features/CartSlice";
import CheckoutSteps from "./CheckoutSteps"; // ✅ ADD THIS

const Shipping = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const countries = getNames();

  const { shippingInfo: savedInfo } = useSelector((state) => state.cart);

  const [shippingInfo, setShippingInfo] = useState({
    address: "",
    city: "",
    phoneNo: "",
    postalCode: "",
    country: "",
  });

  useEffect(() => {
    const localData = localStorage.getItem("shippingInfo");
    const data = savedInfo || (localData ? JSON.parse(localData) : null);

    if (data) {
      setShippingInfo(data);
    }
  }, [savedInfo]);

  const onChange = (e) => {
    setShippingInfo({
      ...shippingInfo,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingInfo(shippingInfo));
    navigate("/confirm-order");
  };

  return (
    <>
      {/* ✅ CHECKOUT STEPS ADDED HERE */}
      <CheckoutSteps shipping />

      <div className="row wrapper mb-5 justify-content-center">
        <div className="col-10 col-lg-5">
          <form
            className="shadow-lg rounded bg-white p-4"
            onSubmit={submitHandler}
          >
            <h2 className="mb-4 text-center">Shipping Info</h2>

            {/* ADDRESS */}
            <div className="mb-3">
              <label className="form-label">Address</label>
              <input
                type="text"
                className="form-control"
                name="address"
                value={shippingInfo.address}
                onChange={onChange}
                required
              />
            </div>

            {/* CITY */}
            <div className="mb-3">
              <label className="form-label">City</label>
              <input
                type="text"
                className="form-control"
                name="city"
                value={shippingInfo.city}
                onChange={onChange}
                required
              />
            </div>

            {/* PHONE */}
            <div className="mb-3">
              <label className="form-label">Phone No</label>
              <input
                type="tel"
                className="form-control"
                name="phoneNo"
                value={shippingInfo.phoneNo}
                onChange={onChange}
                required
              />
            </div>

            {/* POSTAL CODE */}
            <div className="mb-3">
              <label className="form-label">Postal Code</label>
              <input
                type="number"
                className="form-control"
                name="postalCode"
                value={shippingInfo.postalCode}
                onChange={onChange}
                required
              />
            </div>

            {/* COUNTRY */}
            <div className="mb-4">
              <label className="form-label">Country</label>
              <select
                className="form-select"
                name="country"
                value={shippingInfo.country}
                onChange={onChange}
                required
              >
                <option value="">Select Country</option>
                {countries.map((country, index) => (
                  <option key={index} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="checkout-btn w-100 py-2">
              CONTINUE
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Shipping;