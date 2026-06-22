import React from "react";

const CustomPagination = ({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}) => {

  const totalPages = Math.ceil(
    totalItems / itemsPerPage
  );

  const pageNumbers = [];

  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  // don't show pagination if only 1 page
  if (totalPages <= 1) return null;

  return (
    <div className="d-flex justify-content-center mt-5">

      <ul className="pagination">

        {/* PREV BUTTON */}
        <li
          className={`page-item ${
            currentPage === 1 ? "disabled" : ""
          }`}
        >
          <button
            className="page-link"
            onClick={() =>
              onPageChange(currentPage - 1)
            }
          >
            Prev
          </button>
        </li>

        {/* PAGE NUMBERS */}
        {pageNumbers.map((number) => (
          <li
            key={number}
            className={`page-item ${
              currentPage === number
                ? "active"
                : ""
            }`}
          >
            <button
              className="page-link"
              onClick={() =>
                onPageChange(number)
              }
            >
              {number}
            </button>
          </li>
        ))}

        {/* NEXT BUTTON */}
        <li
          className={`page-item ${
            currentPage === totalPages
              ? "disabled"
              : ""
          }`}
        >
          <button
            className="page-link"
            onClick={() =>
              onPageChange(currentPage + 1)
            }
          >
            Next
          </button>
        </li>

      </ul>
    </div>
  );
};

export default CustomPagination;