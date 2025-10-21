import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const products = [
  { id: 1, title: 'Western Dress', category: 'Women', tags: 'dress western female' },
  { id: 2, title: 'Chudi Set', category: 'Women', tags: 'dress chudi ethnic female' },
  { id: 3, title: 'Men Shirt', category: 'Men', tags: 'shirt casual male' },
  { id: 4, title: 'Men Dress Shirt', category: 'Men', tags: 'dress shirt formal male' },
  { id: 5, title: 'Kids Dress', category: 'Kids', tags: 'dress kids children' },
];

function Navbar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const filteredSuggestions = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.tags.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearchChange = e => {
    setSearchTerm(e.target.value);
    setShowSuggestions(e.target.value.length > 0);
  };

  const handleSuggestionClick = title => {
    setSearchTerm(title);
    setShowSuggestions(false);
    setMenuOpen(false);
    navigate(`/shop?search=${encodeURIComponent(title)}`);
  };

  const handleSubmit = e => {
    e.preventDefault();
    setShowSuggestions(false);
    setMenuOpen(false);
    if (searchTerm.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <img
            src="/logo1.png"  // Assume your logo file is in public folder as logo.png
            alt="TrendWave Logo"
            className="logo-image"
          />
        
        </Link>
      </div>

      {/* Navigation links box */}
      <div className={`navbar-links-box ${menuOpen ? 'active' : ''}`}>
        <ul className="navbar-links">
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/shop" onClick={() => setMenuOpen(false)}>Shop</Link></li>
          <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
          <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        </ul>
      </div>

      {/* Search + icons remain separate */}
      <div className="navbar-search-actions">
        <form onSubmit={handleSubmit} className="search-form" autoComplete="off">
          <input
            type="text"
            placeholder="Search products..."
            className="navbar-search"
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <button type="submit" className="search-button" aria-label="Search">
            <FaSearch />
          </button>
          {showSuggestions && searchTerm && (
            <ul className="suggestions-list">
              {filteredSuggestions.length > 0 ? (
                filteredSuggestions.map(item => (
                  <li
                    key={item.id}
                    className="suggestion-item"
                    onClick={() => handleSuggestionClick(item.title)}
                  >
                    {item.title} ({item.category})
                  </li>
                ))
              ) : (
                <li className="no-suggestion">No products found</li>
              )}
            </ul>
          )}
        </form>

        <Link to="/login" className="navbar-login" onClick={() => setMenuOpen(false)} aria-label="Login">
          <FaUser />
        </Link>

        <Link to="/cart" className="navbar-cart" onClick={() => setMenuOpen(false)} aria-label="Cart">
          <FaShoppingCart />
          <span className="cart-count">0</span>
        </Link>
      </div>

      {/* Hamburger menu toggle for mobile */}
      <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>
    </nav>
  );
}

export default Navbar;
