import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Profile.css';

const Profile = ({ onClose }) => {
  const { user, logout, updateProfile } = useAuth();
  const { cart, getCartTotal, clearCart } = useCart();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = () => {
    updateProfile(editData);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      phone: user?.phone || '',
      address: user?.address || ''
    });
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    onClose();
  };

  const orderHistory = [
    {
      id: 1,
      date: '2025-10-12',
      total: 28990,
      status: 'Доставлено',
      items: ['X-Phone Pro', 'USB-C швидкий зарядний адаптер']
    },
    {
      id: 2,
      date: '2025-08-03',
      total: 45990,
      status: 'Доставлено',
      items: ['Ноутбук DevBook 14']
    },
    {
      id: 3,
      date: '2025-07-22',
      total: 7990,
      status: 'В обробці',
      items: ['Бездротові навушники TravelANC']
    }
  ];

  if (!user) {
    return (
      <div className="profile-overlay" onClick={onClose}>
        <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
          <div className="profile-header">
            <div className="profile-user-info">
              <div className="profile-user-details">
                <h2>Гість</h2>
                <p>Ви не ввійшли в акаунт</p>
              </div>
            </div>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>

          <div className="profile-content" style={{padding: '1.5rem'}}>
            <div className="empty-orders">
              <p>Щоб переглянути історію замовлень, будь ласка, увійдіть у свій акаунт.</p>
              <div style={{marginTop: '1rem'}}>
                <button
                  className="login-button"
                  onClick={() => {
                    // Close profile modal and signal app to open login
                    onClose && onClose();
                    window.dispatchEvent(new CustomEvent('openLogin'));
                  }}
                >
                  🔐 Увійти
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-overlay" onClick={onClose}>
      <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="profile-header">
          <div className="profile-user-info">
            <img 
              src={user.avatar} 
              alt={`${user.firstName} ${user.lastName}`}
              className="profile-avatar"
            />
            <div className="profile-user-details">
              <h2>{user.firstName} {user.lastName}</h2>
              <p>{user.email}</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="profile-content">
          <div className="profile-tabs">
            <button
              className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              👤 Профіль
            </button>
            <button
              className={`tab ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              📦 Замовлення
            </button>
            <button
              className={`tab ${activeTab === 'cart' ? 'active' : ''}`}
              onClick={() => setActiveTab('cart')}
            >
              🛒 Кошик ({cart.length})
            </button>
          </div>

          <div className="profile-tab-content">
            {activeTab === 'profile' && (
              <div className="profile-info">
                <div className="profile-section">
                  <div className="section-header">
                    <h3>Особиста інформація</h3>
                    {!isEditing ? (
                      <button 
                        className="edit-btn"
                        onClick={() => setIsEditing(true)}
                      >
                        ✏️ Редагувати
                      </button>
                    ) : (
                      <div className="edit-actions">
                        <button 
                          className="save-btn"
                          onClick={handleSaveProfile}
                        >
                          ✅ Зберегти
                        </button>
                        <button 
                          className="cancel-btn"
                          onClick={handleCancelEdit}
                        >
                          ❌ Скасувати
                        </button>
                      </div>
                    )}
                  </div>

                  {!isEditing ? (
                    <div className="profile-fields">
                      <div className="profile-field">
                        <label>Ім'я:</label>
                        <span>{user.firstName}</span>
                      </div>
                      <div className="profile-field">
                        <label>Прізвище:</label>
                        <span>{user.lastName}</span>
                      </div>
                      <div className="profile-field">
                        <label>Email:</label>
                        <span>{user.email}</span>
                      </div>
                      <div className="profile-field">
                        <label>Телефон:</label>
                        <span>{user.phone || 'Не вказано'}</span>
                      </div>
                      <div className="profile-field">
                        <label>Адреса:</label>
                        <span>{user.address || 'Не вказано'}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="edit-form">
                      <div className="form-group">
                        <label>Ім'я:</label>
                        <input
                          type="text"
                          name="firstName"
                          value={editData.firstName}
                          onChange={handleEditChange}
                        />
                      </div>
                      <div className="form-group">
                        <label>Прізвище:</label>
                        <input
                          type="text"
                          name="lastName"
                          value={editData.lastName}
                          onChange={handleEditChange}
                        />
                      </div>
                      <div className="form-group">
                        <label>Телефон:</label>
                        <input
                          type="tel"
                          name="phone"
                          value={editData.phone}
                          onChange={handleEditChange}
                          placeholder="+380123456789"
                        />
                      </div>
                      <div className="form-group">
                        <label>Адреса:</label>
                        <input
                          type="text"
                          name="address"
                          value={editData.address}
                          onChange={handleEditChange}
                          placeholder="Місто, вулиця, номер будинку"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="profile-actions">
                  <button className="logout-btn" onClick={handleLogout}>
                    🚪 Вийти з акаунта
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="orders-section">
                <h3>Історія замовлень</h3>
                {orderHistory.length > 0 ? (
                  <div className="orders-list">
                    {orderHistory.map(order => (
                      <div key={order.id} className="order-card">
                        <div className="order-header">
                          <div className="order-info">
                            <h4>Замовлення #{order.id}</h4>
                            <p>{order.date}</p>
                          </div>
                          <div className={`order-status ${order.status.toLowerCase()}`}>
                            {order.status}
                          </div>
                        </div>
                        <div className="order-items">
                          <p><strong>Товари:</strong> {order.items.join(', ')}</p>
                        </div>
                        <div className="order-total">
                          <strong>Сума: {order.total} ₴</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-orders">
                    <p>У вас поки немає замовлень</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'cart' && (
              <div className="cart-section">
                <h3>Поточний кошик</h3>
                {cart.length > 0 ? (
                  <div className="cart-summary">
                    <div className="cart-items-summary">
                      {cart.map((item, index) => (
                        <div key={`${item.id}-${item.size}`} className="cart-item-summary">
                          <img src={item.image} alt={item.name} className="cart-item-image-small" />
                          <div className="cart-item-details-summary">
                            <h5>{item.name}</h5>
                            <p>Розмір: {item.size} | Кількість: {item.quantity}</p>
                            <p><strong>{item.price * item.quantity} ₴</strong></p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="cart-total-summary">
                      <h4>Загальна сума: {getCartTotal()} ₴</h4>
                      <button 
                        className="clear-cart-btn"
                        onClick={() => {
                          clearCart();
                          alert('Кошик очищено!');
                        }}
                      >
                        Очистити кошик
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="empty-cart">
                    <p>Ваш кошик порожній</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
