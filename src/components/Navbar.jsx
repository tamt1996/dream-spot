import React from 'react';

function Navbar({ cartCount, onOpenCart }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Dream Spot</h2>
      </div>
      <ul className="nav-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="nav-buttons">
        <button className="cart-btn" onClick={onOpenCart}>
          🛒 Cart ({cartCount})
        </button>
      </div>
    </nav>
  );
}

export default Navbar;