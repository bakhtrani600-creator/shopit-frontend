import React, { useState, useEffect } from "react";

const ImageGallery = ({ product }) => {
  const [activeImg, setActiveImg] = useState("");

  const getImageUrl = (img) => {
    if (!img) return "/images/default_product.png";

    return img.startsWith("http")
      ? img
      : `http://localhost:4000${img}`;
  };

  // set first image
  useEffect(() => {
    if (product?.images?.length > 0) {
      setActiveImg(getImageUrl(product.images[0].url));
    }
  }, [product]);

  return (
    <>
      {/* MAIN IMAGE */}
      <div className="p-3">
        <img
          className="d-block w-100"
          src={activeImg}
          alt="product"
          width="340"
          height="390"
        />
      </div>

      {/* THUMBNAILS */}
      <div className="row justify-content-start mt-5">
        {product?.images?.map((img, index) => {
          const url = getImageUrl(img.url);

          return (
            <div key={index} className="col-2 ms-4 mt-2">
              <img
                src={url}
                alt="thumb"
                height="100"
                width="100"
                onClick={() => setActiveImg(url)}
                style={{
                  cursor: "pointer",
                  border: activeImg === url ? "2px solid orange" : "1px solid #ddd",
                  borderRadius: "5px",
                  padding: "5px"
                }}
              />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ImageGallery;