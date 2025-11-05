import React from "react";
import Hero from "../components/Hero";
import Features from "../components/Features";
import ProductList from "../components/ProductList";
import Banner from "../components/Banner";
import BlogSection from "../components/BlogSection";
import Newsletter from "../components/Newsletter";

const LandingPage = () => {
  return (
    <>
      <Hero />
      <Features />
      <ProductList />
      <Banner />
      <BlogSection />
      <Newsletter />
    </>
  );
};

export default LandingPage;
