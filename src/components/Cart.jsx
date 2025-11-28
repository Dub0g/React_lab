import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = ({ isOpen, onClose }) => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getCartTotal, 
    getCartItemsCount 
  } = useCart();

  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    setIsCheckingOut(true);
    // Симулюємо процес оплати
    setTimeout(() => {
      alert('Замовлення успішно оформлено! Дякуємо за покупку!');
      clearCart();
      setIsCheckingOut(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Кошик покупок</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="cart-content">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h3>Ваш кошик порожній</h3>
              <p>Додайте товари до кошика, щоб продовжити покупки</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="cart-item">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="cart-item-image"
                    />
                    <div className="cart-item-details">
                      <h4>{item.name}</h4>
                      <p className="item-size">Розмір: {item.size}</p>
                      <p className="item-price">{item.price} ₴</p>
                    </div>
                    <div className="cart-item-controls">
                      <div className="quantity-controls">
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          className="quantity-btn"
                          disabled={item.quantity <= 1}
                        >
                          −
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="quantity-btn"
                        >
                          +
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id, item.size)}
                        className="remove-btn"
                        title="Видалити з кошика"
                      >
                        🗑️
                      </button>
                    </div>
                    <div className="item-total">
                      {item.price * item.quantity} ₴
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Товарів: {getCartItemsCount()}</span>
                  </div>
                  <div className="summary-row total-row">
                    <span>До сплати:</span>
                    <span className="total-price">{getCartTotal()} ₴</span>
                  </div>
                </div>

                <div className="cart-actions">
                  <button 
                    onClick={clearCart}
                    className="clear-cart-btn"
                    disabled={isCheckingOut}
                  >
                    Очистити кошик
                  </button>
                  <button 
                    onClick={handleCheckout}
                    className={`checkout-btn ${isCheckingOut ? 'loading' : ''}`}
                    disabled={isCheckingOut}
                  >
                    {isCheckingOut ? 'Оформлення...' : 'Оформити замовлення'}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
