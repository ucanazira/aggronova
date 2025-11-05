import React from "react";
import "../App.css"; // tetap load CSS eksternal kamu

const Hero = () => {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/assets/Banner.png)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="hero-content">
        <button className="btn-hero">Shop Collection</button>
      </div>
    </section>
  );
};

export default Hero;
