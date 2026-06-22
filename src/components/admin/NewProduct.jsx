import React, { useState } from "react";
import { useCreateProductMutation } from "../../redux/api/productsApi";

const NewProduct = () => {
  const [createProduct, { isLoading: loading }] =
    useCreateProductMutation();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "Electronics",
    seller: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Categories
  const categories = [
    "Electronics",
    "Cameras",
    "Laptops",
    "Accessories",
    "Headphones",
    "Food",
    "Books",
    "Sports",
    "Outdoor",
    "Home",
  ];

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    if (!product.name.trim()) {
      return "Product name is required";
    }

    if (!product.description.trim()) {
      return "Description is required";
    }

    if (!product.price || Number(product.price) <= 0) {
      return "Price must be greater than 0";
    }

    if (product.stock === "" || Number(product.stock) < 0) {
      return "Stock cannot be negative";
    }

    if (!product.seller.trim()) {
      return "Seller name is required";
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      const response = await createProduct(product).unwrap();

      setSuccess(
        response?.message || "Product created successfully!"
      );

      // Reset form
      setProduct({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "Electronics",
        seller: "",
      });
    } catch (err) {
      setError(
        err?.data?.message ||
          "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div className="container-fluid wrapper">
      <div className="row justify-content-center">
        <div className="col-10 col-lg-8 mt-5">
          <form
            onSubmit={handleSubmit}
            className="shadow rounded bg-body p-4"
          >
            <h2 className="mb-4 text-center">New Product</h2>

            {/* Error / Success Messages */}
            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            {success && (
              <div className="alert alert-success">
                {success}
              </div>
            )}

            {/* Product Name */}
            <div className="mb-3">
              <label className="form-label">
                Product Name
              </label>

              <input
                type="text"
                className="form-control"
                name="name"
                value={product.name}
                onChange={handleChange}
              />
            </div>

            {/* Description */}
            <div className="mb-3">
              <label className="form-label">
                Description
              </label>

              <textarea
                rows="5"
                className="form-control"
                name="description"
                value={product.description}
                onChange={handleChange}
              />
            </div>

            {/* Price and Stock */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Price
                </label>

                <input
                  type="number"
                  className="form-control"
                  name="price"
                  value={product.price}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Stock
                </label>

                <input
                  type="number"
                  className="form-control"
                  name="stock"
                  value={product.stock}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Category and Seller */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Category
                </label>

                <select
                  className="form-select"
                  name="category"
                  value={product.category}
                  onChange={handleChange}
                >
                  {categories.map((cat) => (
                    <option
                      key={cat}
                      value={cat}
                    >
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Seller Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="seller"
                  value={product.seller}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary w-100 py-2"
              disabled={loading}
            >
              {loading
                ? "CREATING..."
                : "CREATE PRODUCT"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewProduct;