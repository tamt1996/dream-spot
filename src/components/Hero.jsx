import React from 'react';
import heroImg from '../assets/hero.png'; // რადგან hero.png უკვე გაქვს assets-ში

function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <h1>Relish The Taste of Tamil Nadu</h1>
        <p>Handmade with love & traditions. Delicious sweets & snacks delivered to your doorstep.</p>
        <button className="order-btn">Order Now</button>
      </div>
      <div className="hero-image">
        <img src={heroImg} alt="Sweets and Snacks" />
      </div>
    </section>
  );
}

export default Hero;