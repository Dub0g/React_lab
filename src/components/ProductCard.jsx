import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product, onProductClick }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [showSizeSelect, setShowSizeSelect] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, selectedSize);
    setShowSizeSelect(false);
    alert(`${product.name} (розмір ${selectedSize}) додано до кошика!`);
  };

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    setShowSizeSelect(true);
  };

  return (
    <div className="product-card" onClick={() => onProductClick(product)}>
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
        />
        <div className="product-overlay">
          <button 
            className="quick-view-btn"
            onClick={(e) => {
              e.stopPropagation();
              onProductClick(product);
            }}
          >
            Детальніше
          </button>
          <button 
            className="quick-add-btn"
            onClick={handleQuickAdd}
          >
            Швидко додати
          </button>
        </div>
        {!product.inStock && <div className="out-of-stock">Немає в наявності</div>}
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-price">{product.price} ₴</div>
        
        {showSizeSelect && (
          <div className="size-selector" onClick={(e) => e.stopPropagation()}>
            <div className="size-selector-header">
              <span>Виберіть розмір:</span>
              <button 
                className="close-btn"
                onClick={() => setShowSizeSelect(false)}
              >
                ×
              </button>
            </div>
            <div className="sizes">
              {product.sizes.map(size => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            <button className="add-to-cart-btn" onClick={handleAddToCart}>
              Додати до кошика
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
