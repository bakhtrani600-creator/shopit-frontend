import React, { useState } from "react";
import { toast } from "react-toastify";
import {
  useGetAdminReviewsQuery,
  useDeleteReviewMutation,
} from "../../redux/api/productsApi";

const ListReviews = () => {
  const [productId, setProductId] = useState("");

  // Get reviews
  const { data, isLoading, error, refetch } =
    useGetAdminReviewsQuery(productId, {
      skip: !productId,
    });

  // Delete review
  const [deleteReview, { isLoading: deleting }] =
    useDeleteReviewMutation();

  const deleteHandler = async (id) => {
    try {
      await deleteReview({
        productId,
        id,
      }).unwrap();

      toast.success("Review deleted successfully");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="container-fluid px-4">
      <h3 className="my-3">Product Reviews</h3>

      {/* PRODUCT ID INPUT */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Enter Product ID to load reviews"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        />
      </div>

      {/* LOADING */}
      {isLoading && <h5>Loading reviews...</h5>}

      {/* ERROR */}
      {error && (
        <h5 className="text-danger">Error loading reviews</h5>
      )}

      {/* TABLE */}
      {data?.reviews?.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>User</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.reviews.map((review) => (
                <tr key={review._id}>
                  <td>{review.name}</td>

                  <td>
                    <span className="badge bg-warning text-dark">
                      {review.rating} ⭐
                    </span>
                  </td>

                  <td>{review.comment}</td>

                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      disabled={deleting}
                      onClick={() => deleteHandler(review._id)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* NO REVIEWS */}
      {productId && data?.reviews?.length === 0 && (
        <h5 className="text-center mt-4">
          No reviews found for this product
        </h5>
      )}
    </div>
  );
};

export default ListReviews;