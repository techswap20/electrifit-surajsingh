import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Form, Badge } from 'react-bootstrap';
import { HeartFill, Cart3, StarFill } from 'react-bootstrap-icons';
import 'bootstrap/dist/css/bootstrap.min.css';
import CenterWrapper from '../../components/CenterWrapper';
import { getImageUrl } from '../../utils/imageHelper';
import { calculateDiscount, getDiscountText, calculateSavings } from '../../utils/priceHelper';
import { API_URL } from '../../config/api';
import './Brands.css';

const Brands = ({ onAddToCart = () => {} }) => {
  const { slug } = useParams();
  const [sortBy, setSortBy] = useState('newest');
  const [allProducts, setAllProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [brandInfo, setBrandInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(12);
  const observerTarget = useRef(null);

  // Fetch brand info
  useEffect(() => {
    fetchBrandInfo();
    fetchProducts();
  }, [slug]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !isLoadingMore && displayedProducts.length < allProducts.length) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setItemsToShow(prev => prev + 12);
            setIsLoadingMore(false);
          }, 300);
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [isLoadingMore, displayedProducts.length, allProducts.length]);

  // Update displayed products when sort changes or items to show changes
  useEffect(() => {
    let sorted = [...allProducts];

    if (sortBy === 'price_low') {
      sorted.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else if (sortBy === 'price_high') {
      sorted.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    setDisplayedProducts(sorted.slice(0, itemsToShow));
  }, [allProducts, sortBy, itemsToShow]);

  const fetchBrandInfo = async () => {
    try {
      const response = await fetch(`${API_URL}/brands.php?slug=${slug}`);
      const data = await response.json();
      if (data.success && data.data) {
        setBrandInfo(data.data);
      }
    } catch (error) {
      console.error('Error fetching brand info:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/products.php?brand=${slug}&limit=1000`);
      const data = await response.json();
      if (data.success && Array.isArray(data.data)) {
        setAllProducts(data.data);
        setItemsToShow(12);
      } else {
        setAllProducts([]);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      setAllProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(product);
  };

  return (
    <>
      <style>{`
        .brand-hero {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0ba0cd 100%);
          color: #fff;
          padding: 40px 20px;
          margin-bottom: 40px;
          text-align: center;
          border-radius: 8px;
        }
        .brand-hero h1 {
          font-size: 2.5rem;
          margin: 0;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        .brand-hero-logo {
          max-height: 60px;
          margin-bottom: 15px;
          object-fit: contain;
        }
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }
        .product-card {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          overflow: hidden;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          text-decoration: none;
          color: inherit;
          position: relative;
        }
        .product-card:hover {
          box-shadow: 0 8px 24px rgba(6, 182, 212, 0.15);
          transform: translateY(-4px);
          border-color: #06b6d4;
        }
        .product-image {
          width: 100%;
          height: 200px;
          background: #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }
        .product-image img {
          max-width: 90%;
          max-height: 90%;
          object-fit: contain;
        }
        .discount-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          background: #ef4444;
          color: white;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 700;
          z-index: 2;
        }
        .product-info {
          padding: 15px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .product-name {
          font-weight: 600;
          font-size: 0.95rem;
          margin-bottom: 8px;
          line-height: 1.3;
          color: #0f172a;
        }
        .product-price {
          font-size: 1.1rem;
          font-weight: 700;
          color: #06b6d4;
          margin-bottom: 4px;
        }
        .product-old-price {
          font-size: 0.85rem;
          color: #94a3b8;
          text-decoration: line-through;
          margin-right: 8px;
        }
        .product-rating {
          font-size: 0.8rem;
          color: #64748b;
          margin-bottom: 10px;
        }
        .product-actions {
          display: flex;
          gap: 8px;
          margin-top: auto;
        }
        .add-to-cart-btn {
          flex: 1;
          background: #06b6d4;
          color: white;
          border: none;
          padding: 8px 12px;
          border-radius: 6px;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .add-to-cart-btn:hover {
          background: #0891b2;
          transform: scale(1.05);
        }
        .favorite-btn {
          width: 36px;
          height: 36px;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          background: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        .favorite-btn:hover {
          border-color: #06b6d4;
          color: #06b6d4;
        }
        .loading-container {
          text-align: center;
          padding: 60px 20px;
          color: #64748b;
        }
        .no-products {
          text-align: center;
          padding: 60px 20px;
          color: #64748b;
        }
        .sort-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          flex-wrap: wrap;
          gap: 15px;
        }
        .sort-select {
          padding: 8px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          background: white;
          color: #0f172a;
          cursor: pointer;
          font-size: 0.9rem;
        }
        .observer-target {
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
        }
      `}</style>

      <CenterWrapper>
        {/* Brand Header */}
        {brandInfo && (
          <div className="brand-hero">
            {brandInfo.image && (
              <img 
                src={getImageUrl(brandInfo.image)} 
                alt={brandInfo.name}
                className="brand-hero-logo"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            )}
            <h1>{brandInfo.name}</h1>
            {brandInfo.description && (
              <p style={{ marginTop: '10px', marginBottom: '0', fontSize: '0.95rem', opacity: 0.9 }}>
                {brandInfo.description}
              </p>
            )}
          </div>
        )}

        {/* Sort Options */}
        <div className="sort-container">
          <h3 style={{ margin: 0, color: '#0f172a' }}>
            {allProducts.length} Product{allProducts.length !== 1 ? 's' : ''}
          </h3>
          <select 
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="loading-container">
            <p>Loading products...</p>
          </div>
        ) : allProducts.length === 0 ? (
          <div className="no-products">
            <p>No products found for this brand.</p>
          </div>
        ) : (
          <>
            <div className="products-grid">
              {displayedProducts.map((product) => {
                const productLink = product.seo_url || product.slug || product.id;
                const oldPrice = product.old_price || product.compare_price;
                const discount = product.discount_percentage > 0 
                  ? product.discount_percentage 
                  : (oldPrice && product.price ? Math.round(((parseFloat(oldPrice) - parseFloat(product.price)) / parseFloat(oldPrice)) * 100) : 0);

                return (
                  <a
                    key={product.id}
                    href={`/product/${productLink}`}
                    className="product-card"
                    style={{ textDecoration: 'none' }}
                  >
                    <div className="product-image">
                      {discount > 0 && (
                        <span className="discount-badge">{discount}% OFF</span>
                      )}
                      <img
                        src={getImageUrl(product.image) || 'https://via.placeholder.com/300'}
                        alt={product.name}
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/300'; }}
                      />
                    </div>
                    <div className="product-info">
                      <div className="product-name">{product.name}</div>
                      <div className="product-price">
                        ₹{parseFloat(product.price).toFixed(2)}
                        {oldPrice && (
                          <span className="product-old-price">₹{parseFloat(oldPrice).toFixed(2)}</span>
                        )}
                      </div>
                      {product.rating && (
                        <div className="product-rating">
                          <StarFill style={{ color: '#fbbf24', marginRight: '4px' }} size={12} />
                          {product.rating} ({product.reviews_count || 0} reviews)
                        </div>
                      )}
                      <div className="product-actions">
                        <button
                          className="add-to-cart-btn"
                          onClick={(e) => handleAddToCart(e, product)}
                        >
                          🛒 Add to Cart
                        </button>
                        <button className="favorite-btn" onClick={(e) => e.preventDefault()}>
                          <HeartFill size={16} />
                        </button>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {displayedProducts.length < allProducts.length && (
              <div className="observer-target" ref={observerTarget}>
                Loading more...
              </div>
            )}
          </>
        )}
      </CenterWrapper>
    </>
  );
};

export default Brands;
