import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Search = () => {

  const [keyword, setKeyword] = useState("");

  const navigate = useNavigate();

  const searchHandler = (e) => {

    e.preventDefault();

    const params = new URLSearchParams();

    if (keyword.trim()) {
      params.set("keyword", keyword);
    }

    params.set("page", 1);

    navigate(`/?${params.toString()}`);
  };

  return (
    <div className="col-12 col-md-6 mt-2 mt-md-0">

      <form onSubmit={searchHandler}>

        <div className="input-group">

          <input
            type="text"
            id="search_field"
            className="form-control"
            placeholder="Enter Product Name ..."
            name="keyword"
            value={keyword}
            onChange={(e) =>
              setKeyword(e.target.value)
            }
          />

          <button
            id="search_btn"
            className="btn"
            type="submit"
          >
            <i
              className="fa fa-search"
              aria-hidden="true"
            ></i>
          </button>

        </div>

      </form>

    </div>
  );
};

export default Search;