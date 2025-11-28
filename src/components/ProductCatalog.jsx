import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard.jsx';
import ProductDetail from './ProductDetail.jsx';
import { products } from '../data/products';
import './ProductCatalog.css';

const ProductCatalog = ({ selectedCategory, searchTerm }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sortBy, setSortBy] = useState('name');
  const [maxPrice, setMaxPrice] = useState(5000);

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    filtered = filtered.filter(product =>
      product.price <= maxPrice
    );

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
        default:
          return a.name.localeCompare(b.name, 'uk');
      }
    });

    return filtered;
  }, [selectedCategory, searchTerm, sortBy, maxPrice]);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseDetail = () => {
    setSelectedProduct(null);
  };

  const getCategoryTitle = () => {
    switch (selectedCategory) {
      case 'phones':
        return 'Телефони';
      case 'laptops':
        return 'Ноутбуки';
      case 'audio':
        return 'Аудіо';
      case 'accessories':
        return 'Аксесуари';
      default:
        return 'Всі товари';
    }
  };

  return (
    <div className="product-catalog">
      <div className="container">
        <div className="catalog-header">
          <div className="catalog-title">
            <h2>{getCategoryTitle()}</h2>
            <span className="products-count">
              {filteredProducts.length} товар(ів)
            </span>
          </div>

          <div className="catalog-filters">
            <div className="sort-section">
              <label htmlFor="sort">Сортувати за:</label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="name">Назвою</option>
                <option value="price-low">Ціною (по зростанню)</option>
                <option value="price-high">Ціною (по спаданню)</option>
              </select>
            </div>

            <div className="price-range-section">
              <label>Ціна до: {maxPrice} ₴</label>
              <div className="price-inputs">
                <input
                  type="range"
                  min="0"
                  max="50000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value, 10))}
                  className="price-range"
                />
              </div>
            </div>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onProductClick={handleProductClick}
              />
            ))}
          </div>
        ) : (
          <div className="no-products">
            <h3>Товарів не знайдено</h3>
            <p>Спробуйте змінити фільтри або пошуковий запит</p>
          </div>
        )}
      </div>

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={handleCloseDetail}
        />
      )}
    </div>
  );
};

export default ProductCatalog;
