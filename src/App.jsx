import React, { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import Header from './components/Header.jsx';
import ProductCatalog from './components/ProductCatalog.jsx';
import Cart from './components/Cart.jsx';
import LoginForm from './components/LoginForm.jsx';
import RegisterForm from './components/RegisterForm.jsx';
import Profile from './components/Profile.jsx';
import News from './components/News.jsx';
import { Routes, Route } from 'react-router-dom';
import './App.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };

  const handleCartToggle = () => {
    setIsCartOpen(!isCartOpen);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
  };

  const handleLoginClick = () => {
    setIsLoginOpen(true);
  };

  const handleCloseLogin = () => {
    setIsLoginOpen(false);
  };

  const handleSwitchToRegister = () => {
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
  };

  const handleSwitchToLogin = () => {
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
  };

  const handleCloseRegister = () => {
    setIsRegisterOpen(false);
  };

  const handleProfileClick = () => {
    setIsProfileOpen(true);
  };

  const handleCloseProfile = () => {
    setIsProfileOpen(false);
  };

  // Listen for global requests to open login (dispatched from components)
  useEffect(() => {
    const openLogin = () => setIsLoginOpen(true);
    window.addEventListener('openLogin', openLogin);
    return () => window.removeEventListener('openLogin', openLogin);
  }, []);

  // News is now a dedicated page at /news (Header handles navigation)

  return (
    <AuthProvider>
      <CartProvider>
        <div className="App">
          <Header 
            onCategoryChange={handleCategoryChange}
            onSearchChange={handleSearchChange}
            onCartClick={handleCartToggle}
            onLoginClick={handleLoginClick}
            onProfileClick={handleProfileClick}
          />
          <div className="hero">
            <div className="container hero-inner">
              <div className="hero-left">
                <h2 className="hero-title">Gadget Lab — найкращі ґаджети</h2>
                <p className="hero-sub">Смартфони, ноутбуки й аудіо для роботи й розваг.</p>
                <div className="hero-cta">
                  <button className="btn">Переглянути товари</button>
                </div>
              </div>
              <div className="hero-right">
                <img src="" alt="hero" />
              </div>
            </div>
          </div>

          <main>
            <Routes>
              <Route path="/" element={(
                <ProductCatalog 
                  selectedCategory={selectedCategory}
                  searchTerm={searchTerm}
                />
              )} />
              <Route path="/news" element={<News />} />
            </Routes>
          </main>
          
          {/* Модальні вікна */}
          <Cart 
            isOpen={isCartOpen}
            onClose={handleCloseCart}
          />

          {isLoginOpen && (
            <LoginForm 
              onClose={handleCloseLogin}
              onSwitchToRegister={handleSwitchToRegister}
            />
          )}

          {isRegisterOpen && (
            <RegisterForm 
              onClose={handleCloseRegister}
              onSwitchToLogin={handleSwitchToLogin}
            />
          )}

          {isProfileOpen && (
            <Profile 
              onClose={handleCloseProfile}
            />
          )}

          {/* News is now a standalone page at /news */}
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
