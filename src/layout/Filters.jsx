import React, { useState, useEffect } from "react";
import { PRODUCT_CATEGORIES } from "../constants/constants";
import { useSearchParams } from "react-router-dom";

const Filters = ({ handleFilter }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [category, setCategory] = useState("");
  const [ratings, setRatings] = useState("");

  // ✅ URL → STATE SYNC
  useEffect(() => {
    searchParams.has("price[gte]") &&
      setMin(searchParams.get("price[gte]"));

    searchParams.has("price[lte]") &&
      setMax(searchParams.get("price[lte]"));

    searchParams.has("category") &&
      setCategory(searchParams.get("category"));

    searchParams.has("ratings[gte]") &&
      setRatings(searchParams.get("ratings[gte]"));
  }, [searchParams]);

  const submitHandler = (e) => {
    e.preventDefault();

    const params = new URLSearchParams(searchParams);

    // PRICE
    if (min.trim()) params.set("price[gte]", min.trim());
    else params.delete("price[gte]");

    if (max.trim()) params.set("price[lte]", max.trim());
    else params.delete("price[lte]");

    // CATEGORY
    if (category) params.set("category", category);
    else params.delete("category");

    // RATINGS
    if (ratings) params.set("ratings[gte]", ratings);
    else params.delete("ratings[gte]");

    setSearchParams(params);

    handleFilter({
      min: min.trim(),
      max: max.trim(),
      category,
      ratings,
    });
  };

  const handleCategoryChange = (value) => {
    setCategory(value);

    const params = new URLSearchParams(searchParams);

    if (value) params.set("category", value);
    else params.delete("category");

    setSearchParams(params);

    handleFilter({
      min,
      max,
      category: value,
      ratings,
    });
  };

  const handleRatingsChange = (value) => {
    const newValue = ratings === value ? "" : value;

    setRatings(newValue);

    const params = new URLSearchParams(searchParams);

    if (newValue) params.set("ratings[gte]", newValue);
    else params.delete("ratings[gte]");

    setSearchParams(params);

    handleFilter({
      min,
      max,
      category,
      ratings: newValue,
    });
  };

  return (
    <div className="border p-3 filter">
      <h3>Filters</h3>
      <hr />

      {/* PRICE */}
      <h5 className="filter-heading mb-3">Price</h5>

      <form id="filter_form" className="px-2" onSubmit={submitHandler}>
        <div className="row">
          <div className="col">
            <input
              type="number"
              className="form-control"
              placeholder="Min ($)"
              value={min}
              onChange={(e) => setMin(e.target.value)}
            />
          </div>

          <div className="col">
            <input
              type="number"
              className="form-control"
              placeholder="Max ($)"
              value={max}
              onChange={(e) => setMax(e.target.value)}
            />
          </div>

          <div className="col">
            <button type="submit" className="btn btn-primary">
              GO
            </button>
          </div>
        </div>

        {/* CATEGORY */}
        <hr className="my-4" />
        <h5 className="filter-heading mb-3">Category</h5>

        {PRODUCT_CATEGORIES.map((cat, index) => (
          <div className="form-check" key={index}>
            <input
              className="form-check-input"
              type="radio"
              name="category"
              id={`category-${index}`}
              value={cat}
              checked={category === cat}
              onChange={(e) => handleCategoryChange(e.target.value)}
            />
            <label className="form-check-label" htmlFor={`category-${index}`}>
              {cat}
            </label>
          </div>
        ))}

        {/* ⭐ RATINGS */}
        <hr className="my-4" />
        <h5 className="mb-3">Ratings</h5>

        {[5, 4, 3, 2, 1].map((star) => (
          <div className="form-check rating-option" key={star}>
            <input
              className="form-check-input"
              type="checkbox"
              id={`rating-${star}`}
              value={star}
              checked={ratings === String(star)}
              onChange={() => handleRatingsChange(String(star))}
            />
            <label className="form-check-label" htmlFor={`rating-${star}`}>
              <span className="star-rating">
                {"★".repeat(star)}
                {"☆".repeat(5 - star)}
              </span>
            </label>
          </div>
        ))}
      </form>
    </div>
  );
};

export default Filters;