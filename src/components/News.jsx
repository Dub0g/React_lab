import React, { useState } from 'react';
import { newsArticles, newsCategories } from '../data/news';
import './News.css';
import { useNavigate } from 'react-router-dom';

const News = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const filteredNews = selectedCategory === 'all' 
    ? newsArticles 
    : newsArticles.filter(article => article.category === selectedCategory);

  const sortedNews = [...filteredNews].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return new Date(b.date) - new Date(a.date);
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uk-UA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
  };

  const handleBackToList = () => {
    setSelectedArticle(null);
  };

  return (
    <div className="news-page">
      <div className="news-header">
        <div className="news-header-content">
          {selectedArticle ? (
            <button 
              className="back-btn"
              onClick={handleBackToList}
            >
              ← Назад до новин
            </button>
          ) : (
            <h2>📰 Новини Gadget Lab</h2>
          )}
        </div>
        <button className="close-btn" onClick={() => navigate(-1)} aria-label="Close news">×</button>
      </div>

      <div className="news-content">
        {!selectedArticle ? (
          <>
            <div className="news-filters">
              {newsCategories.map(category => (
                <button
                  key={category.id}
                  className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="news-list">
              {sortedNews.map(article => (
                <article 
                  key={article.id} 
                  className={`news-card ${article.featured ? 'featured' : ''}`}
                  onClick={() => handleArticleClick(article)}
                >
                  <div className="news-image">
                    <img src={article.image} alt={article.title} />
                    {article.featured && (
                      <div className="featured-badge">⭐ Рекомендуємо</div>
                    )}
                    <div className="category-badge">{article.category}</div>
                  </div>
                  
                  <div className="news-card-content">
                    <h3 className="news-title">{article.title}</h3>
                    <p className="news-excerpt">{article.excerpt}</p>
                    
                    <div className="news-meta">
                      <span className="news-author">👤 {article.author}</span>
                      <span className="news-date">📅 {formatDate(article.date)}</span>
                    </div>
                    
                    <button className="read-more-btn">
                      Читати повністю →
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredNews.length === 0 && (
              <div className="no-news">
                <h3>Новин не знайдено</h3>
                <p>У даній категорії поки немає новин</p>
              </div>
            )}
          </>
        ) : (
          <div className="article-detail">
            <div className="article-header">
              <div className="article-image">
                <img src={selectedArticle.image} alt={selectedArticle.title} />
                {selectedArticle.featured && (
                  <div className="featured-badge">⭐ Рекомендуємо</div>
                )}
                <div className="category-badge">{selectedArticle.category}</div>
              </div>
              
              <div className="article-header-info">
                <h1 className="article-title">{selectedArticle.title}</h1>
                <div className="article-meta">
                  <span className="article-author">👤 {selectedArticle.author}</span>
                  <span className="article-date">📅 {formatDate(selectedArticle.date)}</span>
                </div>
              </div>
            </div>
            
            <div className="article-content">
              {selectedArticle.content.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="article-actions">
              <button 
                className="back-btn-bottom"
                onClick={handleBackToList}
              >
                ← Назад до списку новин
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default News;
