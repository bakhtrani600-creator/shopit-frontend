import React from "react";
import { Link } from "react-router-dom";

const ProductItem = ({ product }) => {

  const rating = product.ratings || 0;

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  // ✅ Safe Image Handling (FINAL FIX)
  const imageUrl =
    product?.images?.length > 0 && product.images[0]?.url
      ? product.images[0].url.startsWith("http")
        ? product.images[0].url
        : `http://localhost:4000${product.images[0].url}`
      : "/images/default_product.png";

  return (
    <div className="col-sm-12 col-md-6 col-lg-3 my-3">
      <div className="card p-3 rounded h-100 shadow-sm">

        {/* Image */}
        <img
          src={imageUrl}
          alt={product.name}
          className="card-img-top mx-auto"
          style={{ height: "150px", width: "150px", objectFit: "contain" }}
        />

        <div className="card-body d-flex flex-column">

          {/* Name */}
          <h5 className="card-title">
            {product.name}
          </h5>

          {/* Price */}
          <p className="card-text">
            <strong>Rs {product.price}</strong>
          </p>

          {/* ⭐ Stars */}
          <div className="mb-2 d-flex align-items-center">
            <span style={{ color: "#ffb400", fontSize: "18px" }}>
              {"★".repeat(fullStars)}
              {hasHalfStar && "⯨"}
              {"☆".repeat(emptyStars)}
            </span>

            <span className="ms-2 text-muted" style={{ fontSize: "14px" }}>
              ({product.numOfReviews})
            </span>
          </div>

          {/* View Details Button */}
          <Link
            to={`/product/${product._id}`}
            className="btn btn-custom mt-auto"
          >
            View Details
          </Link>

        </div>
      </div>
    </div>
  );
};

export default ProductItem;