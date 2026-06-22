import React, { useState } from "react";
import { useAddReviewMutation, useCanReviewProductQuery } from "../../redux/api/productsApi";
import { toast } from "react-toastify";

const NewReview = ({ productId }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const [addReview, { isLoading }] = useAddReviewMutation();

  // ⭐ CHECK IF USER CAN REVIEW
  const { data, isLoading: checking } = useCanReviewProductQuery(productId);

  const canReview = data?.allowed;

  // =========================
  // SUBMIT REVIEW
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!productId) {
        toast.error("Product ID missing");
        return;
      }

      if (rating === 0) {
        toast.error("Please select rating");
        return;
      }

      if (!comment.trim()) {
        toast.error("Please write a comment");
        return;
      }

      await addReview({
        productId,
        rating,
        comment,
      }).unwrap();

      toast.success("Review posted successfully");

      setRating(0);
      setComment("");

      // Close modal
      const modal = document.getElementById("ratingModal");
      if (modal) {
        const modalInstance =
          window.bootstrap?.Modal.getInstance(modal);
        modalInstance?.hide();
      }
    } catch (error) {
      toast.error(error?.data?.message || "Failed to submit review");
    }
  };

  // 🔒 LOADING STATE
  if (checking) {
    return (
      <p className="mt-3 text-muted">
        Checking review permission...
      </p>
    );
  }

  // ❌ NOT PURCHASED → SHOW ONLY MESSAGE
  if (!canReview) {
    return (
      <p className="mt-3 text-muted">
        Only customers who purchased this product can leave a review.
      </p>
    );
  }

  return (
    <div>
      {/* OPEN BUTTON */}
      <button
        className="btn mt-4"
        style={{
          backgroundColor: "#e58d1d",
          borderColor: "#e58d1d",
          color: "#fff",
        }}
        data-bs-toggle="modal"
        data-bs-target="#ratingModal"
      >
        Submit Your Review
      </button>

      {/* MODAL */}
      <div
        className="modal fade"
        id="ratingModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content p-3">

            <h5 className="mb-3">Submit Review</h5>

            {/* ⭐ STAR RATING */}
            <div style={{ fontSize: "26px", cursor: "pointer" }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => setRating(star)}
                  style={{
                    color: star <= rating ? "#e58d1d" : "#ccc",
                    marginRight: "5px",
                    transition: "0.2s",
                  }}
                >
                  ★
                </span>
              ))}
            </div>

            {/* COMMENT */}
            <textarea
              className="form-control mt-3"
              placeholder="Write your review..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            {/* SUBMIT BUTTON */}
            <button
              className="btn w-100 mt-3"
              onClick={handleSubmit}
              disabled={isLoading}
              style={{
                backgroundColor: "#e58d1d",
                borderColor: "#e58d1d",
                color: "#fff",
              }}
            >
              {isLoading ? "Submitting..." : "Submit Review"}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default NewReview;