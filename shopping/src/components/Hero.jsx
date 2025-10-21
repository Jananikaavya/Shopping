import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
  // Sample links for sales and brands
  const sales = [
    { id: 1, title: 'Flash Sale: 30% off on summer collections', date: 'Oct 20-22', url: '/sale/flash-sale',image:"/sale1.png" },
    { id: 2, title: 'Festival Offer: Buy 2 get 1 free on ethnic wear', date: 'Nov 10-15', url: '/sale/festival-offer',image:'/sale2.png' },
    { id: 3, title: 'Holiday Deals: Extra 15% off with code TREND15', date: 'Dec 1-10', url: '/sale/holiday-deals',image:'/sale3.png' },
  ];

  

  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to TrendWave</h1>
        <p>Discover the best products at incredible prices!</p>
        <Link to="/shop" className="btn-shop">Shop Now</Link>
      </section>

      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="product-list">
          {/* Product cards as before */}
          <div className="product-card">
            <img src="/dress1.png" alt="Product 1" />
            <h3>Navy Floral fork</h3>
            <p>$29.99</p>
          </div>
          <div className="product-card">
            <img src="/dress2.png" alt="Product 2" />
            <h3>Pastel green shirt</h3>
            <p>$39.99</p>
          </div>
          <div className="product-card">
            <img src="/dress3.png" alt="Product 3" />
            <h3>Kids Jeans-shirt</h3>
            <p>$19.99</p>
          </div>
          <div className="product-card">
            <img src="/dress4.png" alt="Product 4" />
            <h3>CoupleCombo Twining</h3>
            <p>$39.99</p>
          </div>
          <div className="product-card">
            <img src="/dress5.png" alt="Product 5" />
            <h3>FamilyCombo Twining</h3>
            <p>$39.99</p>
          </div>
          <div className="product-card">
            <img src="/dress6.png" alt="Product 6" />
            <h3>PartyWear HalfSaree</h3>
            <p>$39.99</p>
          </div>
        </div>
      </section>

     {/* Centered Sale Grid */}
      <section className="sales-center-grid">
        <h2 className="section-title">Upcoming Sales & Promotions</h2>
        <div className="grid-container">
          {sales.map(sale => (
            <Link key={sale.id} to={sale.url} className="grid-item sale-item">
              <div className="sale-image" style={{ backgroundImage: `url('${sale.image}')` }}>
                <div className="gradient-overlay" />
                <div className="sale-text">
                  <h3>{sale.title}</h3>
                  <p>{sale.date}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Hero;
