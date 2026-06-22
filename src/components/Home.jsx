import React, { useEffect } from "react";
import MetaData from "../layout/MetaData";
import { useGetProductsQuery } from "../redux/api/productsApi";
import ProductItem from "../components/ProductItem";
import Loader from "../layout/Loader";
import toast from "react-hot-toast";
import CostumPagination from "../layout/CostumPagination";
import { useSearchParams, useNavigate } from "react-router-dom";
import Filters from "../layout/Filters";

const Home = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // ✅ URL PARAMS
  const page = Number(searchParams.get("page")) || 1;
  const keyword = searchParams.get("keyword") || "";

  // ✅ FILTER PARAMS (MATCHED WITH YOUR FILTER COMPONENT)
  const min = searchParams.get("price[gte]") || "";
  const max = searchParams.get("price[lte]") || "";
  const category = searchParams.get("category") || "";
  const ratings = searchParams.get("ratings[gte]") || ""; // ✅ FIXED & CONSISTENT

  const resPerPage = 4;

  // ✅ API CALL
  const { data, isLoading, error, isError } = useGetProductsQuery({
    page,
    keyword,
    min,
    max,
    category,
    ratings,
  });

  // ✅ ERROR HANDLING
  useEffect(() => {
    if (isError) {
      toast.error(error?.data?.message || "Something went wrong");
    }
  }, [isError, error]);

  // ✅ FILTER HANDLER
  const handleFilter = (filterData) => {
    const params = new URLSearchParams();

    // preserve keyword
    if (keyword) {
      params.set("keyword", keyword);
    }

    // reset page
    params.set("page", 1);

    // PRICE
    if (filterData.min) {
      params.set("price[gte]", filterData.min);
    }

    if (filterData.max) {
      params.set("price[lte]", filterData.max);
    }

    // CATEGORY
    if (filterData.category) {
      params.set("category", filterData.category);
    }

    // RATINGS
    if (filterData.ratings) {
      params.set("ratings[gte]", filterData.ratings);
    }

    navigate(`/?${params.toString()}`);
  };

  // ✅ LOADER
  if (isLoading) return <Loader />;

  return (
    <>
      <MetaData title="Buy the best product online" />

      <div className="container">
        <div className="row">
          {/* FILTERS */}
          <div className="col-12 col-md-3">
            <Filters handleFilter={handleFilter} />
          </div>

          {/* PRODUCTS */}
          <div className="col-12 col-md-9">
            <h1
              id="products_heading"
              className="text-secondary text-center my-4"
            >
              {keyword
                ? `Search Results for "${keyword}"`
                : "Latest Products"}
            </h1>

            <section id="products" className="mt-4">
              <div className="row">
                {data?.products?.length > 0 ? (
                  data.products.map((product) => (
                    <ProductItem key={product._id} product={product} />
                  ))
                ) : (
                  <h4 className="text-center mt-5">No Products Found</h4>
                )}
              </div>
            </section>

            {/* PAGINATION */}
            {data?.productsCount > resPerPage && (
              <CostumPagination
                totalItems={
                  keyword || min || max || category || ratings
                    ? data?.filteredProductsCount
                    : data?.productsCount
                }
                itemsPerPage={resPerPage}
                currentPage={page}
                onPageChange={(newPage) => {
                  const params = new URLSearchParams();

                  if (keyword) {
                    params.set("keyword", keyword);
                  }

                  if (min) {
                    params.set("price[gte]", min);
                  }

                  if (max) {
                    params.set("price[lte]", max);
                  }

                  if (category) {
                    params.set("category", category);
                  }

                  if (ratings) {
                    params.set("ratings[gte]", ratings);
                  }

                  params.set("page", newPage);

                  navigate(`/?${params.toString()}`);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;