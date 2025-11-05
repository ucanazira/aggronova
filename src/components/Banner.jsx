import React from "react";
import "../App.css"; // tetap load CSS eksternal kamu

const Banner = () => {
  return (
    <section
      className="banner"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/assets/banner-2.png)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="banner-content">
        <h3>Special Offer</h3>
        <h2>Succulent Garden Gift Boxes</h2>
        <p>
          Explore our collection of beautiful gift boxes with green succulents.
        </p>
        <button className="btn-banner">Explore The Shop</button>
      </div>
    </section>
  );
};

export default Banner;
