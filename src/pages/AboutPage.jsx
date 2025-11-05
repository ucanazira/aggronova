import React from "react";
import {
  IoLeafOutline,
  IoRocketOutline,
  IoChatbubbleEllipsesOutline,
  IoCubeOutline,
} from "react-icons/io5";
import "../App.css";

export default function AboutPage() {
  return (
    <div className="about-page container">
      {/* HERO SECTION */}
      <section className="about-hero">
        <img
          src="/assets/banner-about.png"
          alt="About Our Plant Shop"
          className="about-hero-img"
        />
        <div className="about-hero-overlay">
          <h1>About GreenLeaf</h1>
          <p>Bringing nature closer to your home, one plant at a time.</p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="about-content">
        <h2 className="section-title">Who We Are</h2>
        <p className="section-text">
          Welcome to <strong>AGRONOVA</strong> — a modern plant shop dedicated
          to bringing greenery and calmness into everyday life. We believe that
          plants aren’t just decorations — they’re living companions that make
          your space more vibrant, balanced, and inspiring.
        </p>

        <h2 className="section-title">What We Do</h2>
        <p className="section-text">
          From indoor plants and succulents to eco-friendly gardening tools, we
          curate premium products that fit seamlessly into any lifestyle. Our
          mission is to help people build sustainable spaces filled with
          freshness and natural energy.
        </p>
      </section>

      {/* OUR PROMISE */}
      <section className="about-promise">
        <h2 className="section-title">Our Promise</h2>
        <div className="promise-grid">
          <div className="promise-item">
            <IoLeafOutline className="promise-icon" />
            <h4>Fresh & Healthy Plants</h4>
            <p>We handpick every plant to ensure top quality and long life.</p>
          </div>

          <div className="promise-item">
            <IoRocketOutline className="promise-icon" />
            <h4>Fast & Safe Delivery</h4>
            <p>Delivered right to your doorstep with eco-safe packaging.</p>
          </div>

          <div className="promise-item">
            <IoChatbubbleEllipsesOutline className="promise-icon" />
            <h4>Friendly Support</h4>
            <p>Our team is ready to help you care for your plants anytime.</p>
          </div>

          <div className="promise-item">
            <IoCubeOutline className="promise-icon" />
            <h4>Sustainable Approach</h4>
            <p>We use recyclable materials and promote green practices.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
