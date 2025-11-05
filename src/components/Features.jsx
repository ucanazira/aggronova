import React from "react";
import { FaShippingFast, FaHeadset, FaUndo } from "react-icons/fa";
import "../App.css";

const Features = () => {
  const data = [
    {
      icon: <FaShippingFast />,
      title: "Free Shipping",
      desc: "Enjoy fast, free delivery on all orders over 100k.",
      color: "#43a047",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      desc: "Our friendly team is here to help you anytime.",
      color: "#1b5e20",
    },
    {
      icon: <FaUndo />,
      title: "Money Back Guarantee",
      desc: "Not satisfied? Get a refund within 30 days.",
      color: "#2e7d32",
    },
  ];

  return (
    <section className="features-section">
      <div className="features container">
        {data.map((f, i) => (
          <div key={i} className="feature-card-modern">
            <div
              className="feature-icon"
              style={{ backgroundColor: f.color + "20", color: f.color }}
            >
              {f.icon}
            </div>
            <h4>{f.title}</h4>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
