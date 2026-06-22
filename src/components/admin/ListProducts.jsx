import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  useGetAdminProductsQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "../../redux/api/productsApi";

const ListProducts = () => {
  const { data, isLoading, error, refetch } = useGetAdminProductsQuery();

  const [updateProduct, { isLoading: isUpdating }] =
    useUpdateProductMutation();

  const [deleteProduct] = useDeleteProductMutation();

  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // ✅ USED (fix ESLint warning properly)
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

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "Electronics",
    seller: "",
  });

  const handleEditClick = (product) => {
    setSelectedProduct(product);

    setFormData({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      stock: product.stock || "",
      category: product.category || "Electronics",
      seller: product.seller || "",
    });

    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      await updateProduct({
        id: selectedProduct._id,
        formData,
      }).unwrap();

      toast.success("Product updated successfully!");
      setShowModal(false);
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Update failed");
    }
  };

  const handleDeleteProduct = async (id) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirm) return;

    try {
      await deleteProduct(id).unwrap();
      toast.success("Product deleted successfully!");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Delete failed");
    }
  };

  if (isLoading)
    return <h4 className="text-center mt-5">Loading...</h4>;

  if (error)
    return (
      <h4 className="text-center mt-5 text-danger">
        Error loading products
      </h4>
    );

  return (
    <div className="container-fluid px-4">
      <h3 className="my-3">{data?.count} Products</h3>

      <div className="table-responsive">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data?.products?.map((product) => (
              <tr key={product._id}>
                <td style={{ fontSize: "12px" }}>{product._id}</td>
                <td>{product.name}</td>
                <td>{product.stock}</td>

                <td>
                  {/* EDIT */}
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => handleEditClick(product)}
                  >
                    ✏️
                  </button>

                  {/* UPLOAD IMAGE */}
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() =>
                      navigate(`/admin/product/upload/${product._id}`)
                    }
                  >
                    <i className="bi bi-image"></i>
                  </button>

                  {/* DELETE PRODUCT */}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      handleDeleteProduct(product._id)
                    }
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal d-block">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Update Product</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                />
              </div>

              <div className="modal-body">

                <input
                  className="form-control mb-2"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                />

                <textarea
                  className="form-control mb-2"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Description"
                />

                <input
                  className="form-control mb-2"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Price"
                />

                <input
                  className="form-control mb-2"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="Stock"
                />

                {/* ✅ CATEGORY FIXED (used properly) */}
                <select
                  className="form-select mb-2"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                <input
                  className="form-control mb-2"
                  name="seller"
                  value={formData.seller}
                  onChange={handleChange}
                  placeholder="Seller"
                />
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn"
                  style={{
                    backgroundColor: "#e88a10",
                    color: "white",
                  }}
                  onClick={handleUpdate}
                  disabled={isUpdating}
                >
                  {isUpdating ? "Updating..." : "Update"}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListProducts;