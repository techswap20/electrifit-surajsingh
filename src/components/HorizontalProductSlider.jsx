import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Heart, ShoppingCart } from 'lucide-react'
import 'bootstrap/dist/css/bootstrap.min.css'

const HorizontalProductSlider = ({ title, products }) => {
  const [currentPosition, setCurrentPosition] = useState(0)
  const itemsPerView = 4

  const canScroll = products.length > itemsPerView

  const scroll = (direction) => {
    if (direction === 'left') {
      setCurrentPosition(Math.max(0, currentPosition - 1))
    } else {
      setCurrentPosition(Math.min(products.length - itemsPerView, currentPosition + 1))
    }
  }

  return (
    <div style={{
      margin: '40px 0',
      padding: '30px 0'
    }}>
      <style>{`
        .product-slider-container {
          position: relative;
          overflow: hidden;
          border-radius: 12px;
        }
        
        .product-slider-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .slider-title {
          font-size: 28px;
          font-weight: 700;
          color: var(--primary);
          margin: 0;
        }
        
        .slider-controls {
          display: flex;
          gap: 10px;
        }
        
        .control-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: none;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        
        .control-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 8px 20px rgba(31, 58, 135, 0.2);
        }
        
        .control-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .products-wrapper {
          display: flex;
          gap: 20px;
          overflow: hidden;
          transition: transform 0.3s ease;
          transform: translateX(-${currentPosition * (100 / itemsPerView)}%);
        }
        
        .product-item {
          flex: 0 0 calc(25% - 15px);
          background: white;
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s ease;
          border: 1px solid #e5e7eb;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
        }
        
        .product-item:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px rgba(31, 58, 135, 0.15);
        }
        
        .product-image {
          width: 100%;
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 80px;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          position: relative;
        }
        
        .product-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: linear-gradient(90deg, var(--secondary), var(--accent));
          color: white;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .product-content {
          padding: 15px;
        }
        
        .product-name {
          font-size: 14px;
          font-weight: 600;
          color: #333;
          margin-bottom: 8px;
          height: 40px;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
        
        .product-rating {
          font-size: 12px;
          color: #ffa500;
          margin-bottom: 10px;
        }
        
        .product-price {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        
        .price-main {
          font-size: 18px;
          font-weight: 700;
          color: var(--primary);
        }
        
        .price-old {
          font-size: 12px;
          color: #999;
          text-decoration: line-through;
        }
        
        .product-actions {
          display: flex;
          gap: 8px;
        }
        
        .action-btn {
          flex: 1;
          padding: 8px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          font-size: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        
        .btn-cart {
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          color: white;
        }
        
        .btn-cart:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(31, 58, 135, 0.2);
        }
        
        .btn-heart {
          background: #ffe5e5;
          color: var(--primary);
        }
        
        .btn-heart:hover {
          background: #ffd6d6;
        }
        
        @media (max-width: 1200px) {
          .product-item {
            flex: 0 0 calc(33.333% - 15px);
          }
        }
        
        @media (max-width: 768px) {
          .product-item {
            flex: 0 0 calc(50% - 10px);
          }
          
          .slider-title {
            font-size: 22px;
          }
        }
      `}</style>
      <div className="product-slider-header">
        <h2 className="slider-title">{title}</h2>
        {canScroll && (
          <div className="slider-controls">
            <button
              className="control-btn"
              onClick={() => scroll('left')}
              disabled={currentPosition === 0}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className="control-btn"
              onClick={() => scroll('right')}
              disabled={currentPosition === products.length - itemsPerView}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>

      <div className="product-slider-container">
        <div className="products-wrapper" style={{
          transform: `translateX(-${currentPosition * (100 / itemsPerView)}%)`
        }}>
          {products.map((product) => (
            <div key={product.id} className="product-item">
              <div className="product-image">
                {product.badge && (
                  <div className="product-badge">{product.badge}</div>
                )}
                {product.image}
              </div>
              <div className="product-content">
                <div className="product-name">{product.name}</div>
                <div className="product-rating">⭐ {product.rating} ({product.reviews} reviews)</div>
                <div className="product-price">
                  <span className="price-main">${product.price}</span>
                  {product.oldPrice && (
                    <span className="price-old">${product.oldPrice}</span>
                  )}
                </div>
                <div className="product-actions">
                  <button className="action-btn btn-cart">
                    <ShoppingCart size={14} />
                    <span style={{ display: 'none' }}>Add</span>
                  </button>
                  <button className="action-btn btn-heart">
                    <Heart size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HorizontalProductSlider
