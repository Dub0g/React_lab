import React, { useState } from 'react';
import './ProductDetail.css';

const ProductDetail = ({ product, onClose }) => {
  const [mainImage, setMainImage] = useState(product.images[0] || product.image);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  const handleThumbnailClick = (src) => {
    setMainImage(src);
  };

  return (
    <div className="product-detail-overlay" onClick={onClose}>
      <div className="product-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>

        <div className="product-detail-content">
          <div className="product-gallery">
            <div className="main-image">
              <img src={mainImage} alt={product.name} className="main-product-image" />
            </div>

            <div className="image-thumbnails">
              {(product.images || []).map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`${product.name} ${idx}`}
                  className={`thumbnail ${mainImage === src ? 'active' : ''}`}
                  onClick={() => handleThumbnailClick(src)}
                />
              ))}
            </div>
          </div>

          <div className="product-info-section">
            <div className="product-header">
              <h1 className="product-title">{product.name}</h1>
              <div className="product-price-large">{product.price} ₴</div>
            </div>

            <div className="product-description-full">
              <h3>Опис</h3>
              <p>{product.description}</p>
            </div>

            <div className="product-specifications">
              <h3>Характеристики</h3>
              <div className="spec-list">
                <div className="spec-item">
                  <div className="spec-label">Категорія</div>
                  <div className="spec-value">{product.category}</div>
                </div>
                <div className="spec-item">
                  <div className="spec-label">Підкатегорія</div>
                  <div className="spec-value">{product.subcategory}</div>
                </div>
                <div className="spec-item">
                  <div className="spec-label">Наявність</div>
                  <div className={`spec-value ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>{product.inStock ? 'В наявності' : 'Немає в наявності'}</div>
                </div>
              </div>
            </div>

            <div className="size-selection">
              <h3>Розмір / Конфігурація</h3>
              <div className="size-options">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="quantity-selection">
              <h3>Кількість</h3>
              <div className="quantity-controls-detail">
                <button className="quantity-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                <div className="quantity-display">{quantity}</div>
                <button className="quantity-btn" onClick={() => setQuantity(q => q + 1)}>+</button>
              </div>
            </div>

            <div className="product-actions">
              <button className="add-to-cart-detail">Додати до кошика</button>
              <div className="total-price">Загалом: {product.price * quantity} ₴</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
