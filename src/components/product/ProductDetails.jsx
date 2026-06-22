import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";

import { useGetProductDetailsQuery } from "../../redux/api/productsApi";
import { addToCart } from "../../redux/features/CartSlice";

import Loader from "../../layout/Loader";
import ImageGallery from "./ImageGallery";
import NewReview from "../reviews/NewReview";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { data, isLoading, isError } = useGetProductDetailsQuery(id);

  const [quantity, setQuantity] = useState(1);

  if (isLoading) return <Loader />;

  if (isError || !data?.product) {
    return (
      <h3 className="text-center mt-5 text-danger">
        Product not found or something went wrong
      </h3>
    );
  }

  const product = data.product;
  const reviews = product?.reviews || [];

  // ⭐ rating calculation
  const rating = product?.ratings || 0;
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;

  const increaseQty = () => {
    if (quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const addToCartHandler = () => {
    if (product.stock <= 0) return;

    dispatch(
      addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        description: product.description,
        image: product.images?.[0]?.url || "/images/default_product.png",
        stock: product.stock,
        quantity,
      })
    );

    alert("Product Added To Cart");
  };

  return (
    <div className="row d-flex justify-content-around">

      {/* IMAGE */}
      <div className="col-12 col-lg-5 img-fluid">
        <ImageGallery product={product} />
      </div>

      {/* DETAILS */}
      <div className="col-12 col-lg-5 mt-5">

        <h3>{product.name}</h3>
        <p>Product # {product._id}</p>

        <hr />

        {/* ⭐ RATING */}
        <div className="d-flex align-items-center">
          <span style={{ color: "#ffb400" }}>
            {"★".repeat(fullStars)}
            {"☆".repeat(emptyStars)}
          </span>

          <span className="ms-2">
            ({product.numOfReviews || 0} Reviews)
          </span>
        </div>

        <hr />

        <h3>Rs {product.price}</h3>

        <hr />

        <p>
          Status:{" "}
          <span className={product.stock > 0 ? "text-success" : "text-danger"}>
            {product.stock > 0 ? "In Stock" : "Out Of Stock"}
          </span>
        </p>

        <hr />

        {/* QUANTITY */}
        <div className="d-flex align-items-center mb-3">
          <button className="btn btn-dark" onClick={decreaseQty} disabled={quantity <= 1}>
            -
          </button>

          <input
            type="number"
            className="form-control text-center mx-2"
            style={{ width: "70px" }}
            value={quantity}
            readOnly
          />

          <button
            className="btn btn-dark"
            onClick={increaseQty}
            disabled={quantity >= product.stock}
          >
            +
          </button>
        </div>

        {/* ADD TO CART */}
        <button
          className="add-to-cart-btn"
          onClick={addToCartHandler}
          disabled={product.stock === 0}
        >
          Add To Cart
        </button>

        <hr />

        <h4>Description:</h4>
        <p>{product.description}</p>

        <hr />

        <p>
          Sold by: <strong>{product.seller}</strong>
        </p>

        <hr />

        {/* REVIEWS */}
        <h5>Reviews</h5>

        {reviews.length > 0 ? (
          reviews.map((rev, index) => (
            <div key={index} className="border p-3 mb-3 rounded bg-light">
              <div className="d-flex justify-content-between">
                <strong>{rev.name}</strong>

                <span style={{ color: "#ffb400" }}>
                  {"★".repeat(rev.rating)}
                  {"☆".repeat(5 - rev.rating)}
                </span>
              </div>

              <p className="mt-2 mb-0">{rev.comment}</p>
            </div>
          ))
        ) : (
          <p className="text-muted">No reviews yet</p>
        )}

        {/* REVIEW SECTION */}
        <div className="mt-4">
          <NewReview productId={product._id} />
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;