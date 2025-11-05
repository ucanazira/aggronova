import React from "react";

const blogs = [
  {
    id: 1,
    title: "How to grow plants with cuttings",
    img: "/assets/1.png",
  },
  {
    id: 2,
    title: "Nature earth's homesick?",
    img: "/assets/2.png",
  },
  {
    id: 3,
    title: "How green plants calm your mind",
    img: "/assets/3.png",
  },
];

const BlogSection = () => {
  return (
    <section className="blog container">
      <h3>From Our Blog</h3>
      <div className="blog-grid">
        {blogs.map((b) => (
          <div key={b.id} className="blog-card">
            <img src={b.img} alt={b.title} />
            <h4>{b.title}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
