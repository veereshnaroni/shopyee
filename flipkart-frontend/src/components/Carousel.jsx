import React from "react";

const Carousel = () => {
  const banners = [
    "/assets/images/banner1.jpg",
    "/assets/images/banner2.jpg",
  ];

  return (
    <div style={{ display: "flex", overflowX: "auto", padding: "10px" }}>
      {banners.map((banner, i) => (
        <img key={i} src={banner} alt={`banner-${i}`} style={{ width: "100%", marginRight: "10px", borderRadius: "8px" }} />
      ))}
    </div>
  );
};

export default Carousel;