import React from "react";

const Newsletter = () => {
  return (
    <section className="newsletter">
      <h3>Get 20% Off Your Next Order</h3>
      <p>Join our newsletter for exclusive offers and updates.</p>
      <div className="newsletter-input">
        <input type="email" placeholder="Enter your email" />
        <button className="btn">Subscribe</button>
      </div>
    </section>
  );
};

export default Newsletter;
