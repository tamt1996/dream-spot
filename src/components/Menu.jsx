import React, { useState } from 'react';

const menu1Products = [
  { id: 1, name: 'Murukku', price: 'Rs.50', image: '/images/1.png' },
  { id: 2, name: 'Thattai', price: 'Rs.40', image: '/images/2.png' },
  { id: 3, name: 'Seevai', price: 'Rs.60', image: '/images/3.png' },
  { id: 4, name: 'Oomapodi', price: 'Rs.90', image: '/images/4.png' },
  { id: 5, name: 'Mixture', price: 'Rs.75', image: '/images/5.png' },
  { id: 6, name: 'Pakkoda', price: 'Rs.50', image: '/images/6.png' },
  { id: 7, name: 'Karasev', price: 'Rs.50', image: '/images/7.png' },
  { id: 8, name: 'Bananachips', price: 'Rs.80', image: '/images/8.png' },
];

const menu2Products = [
  { id: 9, name: 'Adhirasam', price: 'Rs.50', image: '/images/9.png' },
  { id: 10, name: 'Jangiri', price: 'Rs.40', image: '/images/10.png' },
  { id: 11, name: 'Mysorepak', price: 'Rs.60', image: '/images/11.png' },
  { id: 12, name: 'Palkova', price: 'Rs.90', image: '/images/12.png' },
  { id: 13, name: 'Kesari', price: 'Rs.75', image: '/images/13.png' },
  { id: 14, name: 'Laddu', price: 'Rs.50', image: '/images/14.png' },
  { id: 15, name: 'Badusha', price: 'Rs.50', image: '/images/15.png' },
  { id: 16, name: 'Halwa', price: 'Rs.80', image: '/images/16.png' },
];

function Menu({ onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState('');

  // გაფილტვრა საძიებო სიტყვის მიხედვით
  const filteredMenu1 = menu1Products.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMenu2 = menu2Products.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="menu" className="menu-section">
      {/* Search Bar Header */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Hi, search sweet..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Menu 1 */}
      <div className="menu-block">
        <h2>Menu - 1</h2>
        <div className="card-grid">
          {filteredMenu1.map((item) => (
            <div key={item.id} className="product-card">
              <img src={item.image} alt={item.name} className="product-img" />
              <div className="card-title-row">
                <h3>{item.name}</h3>
                <span className="price">{item.price}</span>
              </div>
              <div className="card-action-row">
                <button className="buy-btn" onClick={() => onAddToCart(item)}>
                  Buy Now
                </button>
                <span className="star-icon">★</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Menu 2 */}
      <div className="menu-block">
        <h2>Menu - 2</h2>
        <div className="card-grid">
          {filteredMenu2.map((item) => (
            <div key={item.id} className="product-card">
              <img src={item.image} alt={item.name} className="product-img" />
              <div className="card-title-row">
                <h3>{item.name}</h3>
                <span className="price">{item.price}</span>
              </div>
              <div className="card-action-row">
                <button className="buy-btn" onClick={() => onAddToCart(item)}>
                  Buy Now
                </button>
                <span className="star-icon">★</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;