import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import "../App.css";

const products = [
  {
    id: 1,
    name: "Monstera",
    price: 150000,
    category: "Indoor",
    img: "/assets/monsterra.png",
  },
  {
    id: 2,
    name: "Snake Plant",
    price: 120000,
    category: "Indoor",
    img: "/assets/snake-plant.png",
  },
  {
    id: 3,
    name: "Cactus",
    price: 100000,
    category: "Succulent",
    img: "/assets/cactus.png",
  },
  {
    id: 4,
    name: "Fern",
    price: 90000,
    category: "Outdoor",
    img: "/assets/fern.png",
  },
  {
    id: 5,
    name: "Aloe Vera",
    price: 110000,
    category: "Succulent",
    img: "/assets/aloe-vera.png",
  },
  {
    id: 6,
    name: "Peace Lily",
    price: 130000,
    category: "Indoor",
    img: "/assets/lily-peace.png",
  },
];

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  return (
    <section className="products container">
      <h2 className="section-title">Our Plants</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.img} alt={p.name} />
            <h4>{p.name}</h4>
            <p>Rp {p.price.toLocaleString()}</p>
            <button
              className="btn"
              onClick={() => handleAddToCart(p)}
              disabled={isInCart(p.id)}
            >
              {isInCart(p.id) ? "Added" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductList;
