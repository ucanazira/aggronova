import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, removeFromCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="cart-page container">
      <h2 className="cart-title">Shopping Cart</h2>

      {items.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.img} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>Rp {item.price.toLocaleString()}</p>
                  <div className="cart-item-controls">
                    <button
                      onClick={() => dispatch(decrement(item.id))}
                      className="qty-btn"
                    >
                      −
                    </button>
                    <span className="qty">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(increment(item.id))}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="remove-btn"
                  title="Remove from cart"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total Items: {totalQty}</h3>
            <h3>Total Price: Rp {totalPrice.toLocaleString()}</h3>

            <div className="cart-actions">
              <button
                onClick={() => alert("Checkout coming soon")}
                className="btn checkout-btn"
              >
                Checkout
              </button>

              <Link to="/products">
                <button className="btn continue-btn">Continue Shopping</button>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
