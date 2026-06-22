import React, { useState, useRef } from "react";
import { toast } from "react-toastify";
import {
  useUploadProductImageMutation,
  useGetAdminProductsQuery,
  useDeleteProductImageMutation,
} from "../../redux/api/productsApi";

const UploadImages = () => {
  const fileInputRef = useRef(null);

  const { data, refetch } = useGetAdminProductsQuery();
  const [uploadProductImage, { isLoading }] = useUploadProductImageMutation();
  const [deleteProductImage] = useDeleteProductImageMutation();

  const [selectedProduct, setSelectedProduct] = useState("");
  const [newImages, setNewImages] = useState([]);

  // ======================
  // File select
  // ======================
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    const previews = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));

    setNewImages(previews);
  };

  // ======================
  // Remove preview
  // ======================
  const removePreview = (index) => {
    setNewImages((prev) => prev.filter((_, i) => i !== index));
  };

  // ======================
  // Upload
  // ======================
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!selectedProduct) return toast.error("Select product");
    if (newImages.length === 0) return toast.error("Select images");

    try {
      for (let img of newImages) {
        await uploadProductImage({
          id: selectedProduct,
          image: img.file,
        }).unwrap();
      }

      toast.success("Images uploaded!");
      setNewImages([]);
      fileInputRef.current.value = "";

      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Upload failed");
    }
  };

  // ======================
  // DELETE IMAGE
  // ======================
  const handleDeleteImage = async (productId, imageId) => {
    try {
      await deleteProductImage({
        productId,
        imageId,
      }).unwrap();

      toast.success("Image deleted!");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Delete failed");
    }
  };

  // selected product full object (SAFE)
  const selectedProductData =
    data?.products?.find((p) => p._id === selectedProduct) || null;

  return (
    <div className="container-fluid wrapper">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-9 mt-5">

          <form onSubmit={handleUpload} className="shadow p-4 bg-white rounded">

            <h2 className="mb-4">Upload Product Images</h2>

            {/* PRODUCT SELECT */}
            <select
              className="form-select mb-3"
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
            >
              <option value="">Select Product</option>
              {data?.products?.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>

            {/* FILE INPUT */}
            <input
              type="file"
              multiple
              className="form-control mb-3"
              ref={fileInputRef}
              onChange={handleFileChange}
            />

            {/* NEW PREVIEW */}
            <div className="row">
              {newImages.map((img, i) => (
                <div className="col-md-3 mb-3" key={i}>
                  <div className="card">
                    <img
                      src={img.url}
                      style={{ height: "120px", objectFit: "cover" }}
                      className="card-img-top"
                      alt="preview"
                    />

                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => removePreview(i)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* UPLOADED IMAGES */}
            <h5 className="mt-4">Uploaded Images</h5>

            <div className="row">
              {selectedProductData?.images?.length > 0 ? (
                selectedProductData.images.map((img) => (
                  <div className="col-md-3 mb-3" key={img._id}>
                    <div className="card shadow-sm">

                      <img
                        src={img.url}
                        className="card-img-top"
                        style={{ height: "140px", objectFit: "cover" }}
                        alt="uploaded"
                      />

                    <button
  type="button"
  onClick={() =>
    handleDeleteImage(selectedProduct, img._id)
  }
  style={{
    backgroundColor: "#e88a10",
    color: "white",
    border: "none",
    width: "300%",
    padding: "8px 0",
    fontWeight: "500",
  }}
>
  🗑 Delete
</button>

                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted">No images uploaded yet</p>
              )}
            </div>

            {/* SUBMIT */}
            <button
              className="btn w-100 mt-3 text-white"
              style={{ backgroundColor: "#e88a10" }}
              disabled={isLoading}
            >
              {isLoading ? "Uploading..." : "Upload"}
            </button>

          </form>

        </div>
      </div>
    </div>
  );
};

export default UploadImages;