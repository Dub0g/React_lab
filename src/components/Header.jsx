import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Header.css';

import { useNavigate } from 'react-router-dom';

const Header = ({ onCategoryChange, onSearchChange, onCartClick, onProfileClick, onLoginClick }) => {
  const { getCartItemsCount } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const categories = [
    { id: 'all', name: 'Все' },
    { id: 'phones', name: 'Телефони' },
    { id: 'laptops', name: 'Ноутбуки' },
    { id: 'audio', name: 'Аудіо' },
    { id: 'accessories', name: 'Аксесуари' }
  ];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearchChange(value);
  };

  const handleCategoryClick = (categoryId) => {
    onCategoryChange(categoryId);
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Логотип */}
          <div className="logo">
            <img src="/logo.svg" alt="Gadget Lab" className="site-logo" />
            <span className="site-title">Gadget Lab</span>
          </div>

          {/* Навігація */}
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            {categories.map(category => (
              <button
                key={category.id}
                className="nav-button"
                onClick={() => handleCategoryClick(category.id)}
              >
                {category.name}
              </button>
            ))}
            <button 
              className="nav-button news-btn"
              onClick={() => {
                navigate('/news');
                setIsMenuOpen(false);
              }}
              aria-label="News"
            >
              <span className="news-emoji">📰</span>
              <span className="news-text">Новини</span>
            </button>
          </nav>

          {/* Пошук */}
          <div className="search">
            <input
              type="text"
              placeholder="Пошук товарів..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="search-input"
              aria-label="Search products"
            />
            <button className="search-button" aria-label="Search">
              🔍
            </button>
          </div>

          {/* Права частина */}
          <div className="header-actions">
            {/* Кошик */}
            <div className="cart-icon">
              <button className="cart-button" onClick={onCartClick}>
                🛒
                <span className="cart-count">{getCartItemsCount()}</span>
              </button>
            </div>

            {/* Профіль або вхід */}
            <div className="auth-section">
              {isAuthenticated ? (
                <button className="profile-button" onClick={onProfileClick}>
                  <img 
                    src={user.avatar} 
                    alt={user.firstName}
                    className="user-avatar"
                  />
                  <span className="user-name">{user.firstName}</span>
                </button>
              ) : (
                <button className="login-button" onClick={onLoginClick}>
                  👤 Вхід
                </button>
              )}
            </div>
          </div>

          {/* Мобільне меню */}
          <button 
            className="mobile-menu-button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
