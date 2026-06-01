import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Trash2, ShoppingCart, ArrowLeft, Heart, Star } from 'lucide-react'
import 'bootstrap/dist/css/bootstrap.min.css'

const Favorites = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([
    {
      id: 1,
      name: 'Wireless Headphones Pro',
      price: 79.99,
      oldPrice: 129.99,
      image: 'https://via.placeholder.com/300x300?text=Headphones',
      category: 'Electronics',
      rating: 4.5,
      reviews: 128
    },
    {
      id: 2,
      name: 'USB-C Fast Cable',
      price: 12.99,
      oldPrice: 19.99,
      image: 'https://via.placeholder.com/300x300?text=USB+Cable',
      category: 'Accessories',
      rating: 4.8,
      reviews: 256
    },
    {
      id: 3,
      name: 'Power Bank 20000mAh',
      price: 34.99,
      oldPrice: 59.99,
      image: 'https://via.placeholder.com/300x300?text=Power+Bank',
      category: 'Electronics',
      rating: 4.6,
      reviews: 189
    },
    {
      id: 4,
      name: 'LED Desk Lamp',
      price: 42.99,
      oldPrice: 69.99,
      image: 'https://via.placeholder.com/300x300?text=Desk+Lamp',
      category: 'Lighting',
      rating: 4.7,
      reviews: 234
    },
    {
      id: 5,
      name: 'Bluetooth Speaker',
      price: 45.99,
      oldPrice: 79.99,
      image: 'https://via.placeholder.com/300x300?text=Speaker',
      category: 'Electronics',
      rating: 4.4,
      reviews: 167
    },
    {
      id: 6,
      name: 'Phone Mount Stand',
      price: 15.99,
      oldPrice: 24.99,
      image: 'https://via.placeholder.com/300x300?text=Phone+Stand',
      category: 'Accessories',
      rating: 4.5,
      reviews: 98
    }
  ])

  const removeFavorite = (id) => {
    setFavorites(favorites.filter(item => item.id !== id))
  }

  const addToCart = (product) => {
    // ✅ Removed login check - add directly to cart now
    // Login check ab Checkout pe hoga

    // Load existing cart from localStorage
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');

    // Check if product already exists
    const existingIndex = existingCart.findIndex(item => item.product_id === product.id);

    if (existingIndex >= 0) {
      existingCart[existingIndex].quantity += 1;
    } else {
      existingCart.push({
        product_id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
        sku: product.sku
      });
    }

    localStorage.setItem('cart', JSON.stringify(existingCart));
    alert('✅ Product added to cart!');
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f7fa', paddingTop: '40px', paddingBottom: '80px' }}>
      <style>{`
        .favorites-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .page-header {
          margin-bottom: 50px;
          animation: fadeInDown 0.6s ease;
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #0ba0cd;
          text-decoration: none;
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 20px;
          transition: all 0.3s ease;
          padding: 6px 12px;
          border-radius: 4px;
        }

        .back-link:hover {
          background: rgba(11, 160, 205, 0.1);
          transform: translateX(-4px);
        }

        .page-title-section h1 {
          font-size: 3rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 10px 0;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .page-title-section p {
          color: #64748b;
          font-size: 16px;
          margin: 0;
        }

        .favorites-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 25px;
          animation: fadeIn 0.8s ease 0.2s backwards;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .product-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
        }

        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px rgba(31, 58, 135, 0.15);
          border-color: #0ba0cd;
        }

        .product-image-wrapper {
          position: relative;
          width: 100%;
          height: 250px;
          background: #f8fafc;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .product-card:hover .product-image {
          transform: scale(1.05);
        }

        .discount-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
          color: white;
          padding: 6px 12px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .favorite-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 40px;
          height: 40px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          color: #dc2626;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .favorite-badge:hover {
          background: #dc2626;
          color: white;
          transform: scale(1.1);
        }

        .product-details {
          padding: 20px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .category-badge {
          display: inline-block;
          background: #eff6ff;
          color: #0ba0cd;
          padding: 4px 10px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 10px;
          width: fit-content;
        }

        .product-name {
          font-size: 16px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 8px;
          line-height: 1.4;
          min-height: 40px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .rating-section {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 12px;
        }

        .stars {
          display: flex;
          gap: 2px;
          color: #fbbf24;
        }

        .star {
          width: 14px;
          height: 14px;
        }

        .rating-text {
          font-size: 12px;
          color: #64748b;
        }

        .price-section {
          margin-bottom: 16px;
          margin-top: auto;
        }

        .price-row {
          display: flex;
          align-items: baseline;
          gap: 10px;
        }

        .current-price {
          font-size: 24px;
          font-weight: 800;
          color: #0ba0cd;
        }

        .original-price {
          font-size: 14px;
          color: #94a3b8;
          text-decoration: line-through;
        }

        .savings {
          font-size: 12px;
          color: #10b981;
          font-weight: 600;
        }

        .action-buttons {
          display: flex;
          gap: 10px;
          margin-top: 16px;
        }

        .btn-add-cart {
          flex: 1;
          padding: 12px;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 14px;
        }

        .btn-add-cart:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(31, 58, 135, 0.3);
        }

        .btn-remove {
          padding: 12px 14px;
          background: #fee2e2;
          color: #dc2626;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
        }

        .btn-remove:hover {
          background: #fecaca;
          color: #991b1b;
          transform: translateY(-2px);
        }

        .empty-state {
          text-align: center;
          padding: 80px 40px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
        }

        .empty-icon {
          font-size: 80px;
          margin-bottom: 20px;
        }

        .empty-title {
          font-size: 28px;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 10px;
        }

        .empty-text {
          color: #64748b;
          font-size: 16px;
          margin-bottom: 30px;
          max-width: 400px;
          margin-left: auto;
          margin-right: auto;
        }

        .btn-browse {
          display: inline-block;
          padding: 14px 36px;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          text-decoration: none;
          border-radius: 6px;
          font-weight: 700;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .btn-browse:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(31, 58, 135, 0.3);
        }

        .favorites-count {
          background: #eff6ff;
          color: #0ba0cd;
          padding: 8px 14px;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          display: inline-block;
          margin-bottom: 20px;
        }

        @media (max-width: 768px) {
          .page-title-section h1 {
            font-size: 2rem;
          }

          .favorites-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 20px;
          }

          .empty-state {
            padding: 60px 30px;
          }
        }
      `}</style>

      <div className="favorites-container">
        {/* Header Section */}
        <div className="page-header">
          <Link to="/" className="back-link">
            <ArrowLeft size={18} />
            Back to Home
          </Link>
          <div className="page-title-section">
            <h1>💖 My Wishlist</h1>
            <p>Your collection of favorite products</p>
          </div>
        </div>

        {/* Favorites Content */}
        {favorites.length > 0 ? (
          <>
            <div className="favorites-count">
              ❤️ {favorites.length} item{favorites.length !== 1 ? 's' : ''} in wishlist
            </div>
            <div className="favorites-grid">
              {favorites.map((item) => {
                const discount = item.oldPrice ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100) : 0;
                const savings = item.oldPrice ? (item.oldPrice - item.price).toFixed(2) : 0;
                
                return (
                  <div key={item.id} className="product-card">
                    {/* Image Section */}
                    <div className="product-image-wrapper">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="product-image"
                        onError={(e) => e.target.src = 'https://via.placeholder.com/300x300?text=Product'}
                      />
                      {discount > 0 && (
                        <div className="discount-badge">
                          SAVE {discount}%
                        </div>
                      )}
                      <div
                        className="favorite-badge"
                        onClick={() => removeFavorite(item.id)}
                        title="Remove from wishlist"
                      >
                        <Heart size={20} fill="currentColor" />
                      </div>
                    </div>

                    {/* Details Section */}
                    <div className="product-details">
                      <div className="category-badge">{item.category}</div>
                      <h3 className="product-name">{item.name}</h3>

                      {/* Rating */}
                      <div className="rating-section">
                        <div className="stars">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              fill={i < Math.floor(item.rating) ? 'currentColor' : 'none'}
                              className="star"
                            />
                          ))}
                        </div>
                        <span className="rating-text">
                          {item.rating} ({item.reviews})
                        </span>
                      </div>

                      {/* Price */}
                      <div className="price-section">
                        <div className="price-row">
                          <span className="current-price">₹{item.price}</span>
                          {item.oldPrice && (
                            <>
                              <span className="original-price">₹{item.oldPrice}</span>
                              <span className="savings">Save ₹{savings}</span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="action-buttons">
                        <button
                          className="btn-add-cart"
                          onClick={() => addToCart(item)}
                        >
                          <ShoppingCart size={18} />
                          Add to Cart
                        </button>
                        <button
                          className="btn-remove"
                          onClick={() => removeFavorite(item.id)}
                          title="Remove from wishlist"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">😔</div>
            <h2 className="empty-title">Your Wishlist is Empty</h2>
            <p className="empty-text">
              Start adding your favorite products to build your personal wishlist. You'll be able to access them anytime!
            </p>
            <Link to="/shop" className="btn-browse">
              Explore Our Collection
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Favorites
