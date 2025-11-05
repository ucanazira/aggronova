import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setSearchQuery } from "../redux/searchSlice";
import { FaBars, FaTimes, FaShoppingCart, FaSearch } from "react-icons/fa";
import "../App.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [localQuery, setLocalQuery] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart.items || []);
  const totalQty = items.reduce(
    (sum, i) => sum + (i.qty || i.quantity || 0),
    0
  );

  const handleSearch = (e) => {
    e.preventDefault();
    if (!localQuery.trim()) return;
    dispatch(setSearchQuery(localQuery));
    navigate("/products");
    setShowSearch(false);
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="nav-container">
        {/* NAV LINKS - LEFT */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/products" onClick={() => setMenuOpen(false)}>
            Shop
          </Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </div>

        {/* LOGO - CENTER */}
        <Link to="/" className="logo">
          <img
            src="/assets/Logo.png"
            alt="Plant Shop Logo"
            className="logo-img"
          />
        </Link>

        {/* ICONS - RIGHT */}
        <div className="nav-icons">
          {/* SEARCH */}
          <div className={`search-wrapper ${showSearch ? "active" : ""}`}>
            <FaSearch
              className="nav-icon"
              onClick={() => setShowSearch(!showSearch)}
            />
            <form
              className={`search-box-modern ${showSearch ? "show" : ""}`}
              onSubmit={handleSearch}
            >
              <input
                type="text"
                placeholder="Search..."
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
              />
            </form>
          </div>

          {/* CART */}
          <div className="cart-icon-wrapper">
            <Link to="/cart">
              <FaShoppingCart className="nav-icon" />
              {totalQty > 0 && <span className="cart-badge">{totalQty}</span>}
            </Link>
          </div>

          {/* HAMBURGER MENU */}
          <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
