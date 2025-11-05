import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoCart, IoSearch, IoPersonOutline } from "react-icons/io5";
import { useSelector, useDispatch } from "react-redux";
import { setSearchQuery } from "../redux/searchSlice";
import "../App.css";

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);
  const [localQuery, setLocalQuery] = useState("");

  const items = useSelector((state) => state.cart.items || []);
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchQuery(localQuery));
    navigate("/products"); // arahkan ke halaman produk
    setShowSearch(false);
  };

  return (
    <header className="header">
      <div className="nav-container">
        {/* LEFT */}
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        {/* CENTER */}
        <Link to="/" className="logo">
          <img
            src="/assets/Logo.png"
            alt="Plant Shop Logo"
            className="logo-img"
          />
        </Link>

        {/* RIGHT */}
        <div className="nav-icons ion-icons">
          <div className="search-wrapper">
            <IoSearch
              className="nav-icon"
              onClick={() => setShowSearch(!showSearch)}
            />
            {showSearch && (
              <form className="search-box" onSubmit={handleSearch}>
                <input
                  type="text"
                  placeholder="Search plants..."
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                />
              </form>
            )}
          </div>

          <div className="cart-icon-wrapper">
            <Link to="/cart">
              <IoCart className="nav-icon" />
              {totalQty > 0 && <span className="cart-badge">{totalQty}</span>}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
