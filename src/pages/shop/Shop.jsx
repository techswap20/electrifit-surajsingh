import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, Dropdown } from 'react-bootstrap';
import { HeartFill, Cart3, StarFill } from 'react-bootstrap-icons';
import 'bootstrap/dist/css/bootstrap.min.css';
import CenterWrapper from '../../components/CenterWrapper';
import { getImageUrl } from '../../utils/imageHelper';
import { calculateDiscount, getDiscountText, calculateSavings } from '../../utils/priceHelper';
import { API_URL } from '../../config/api';
import { useLocation } from 'react-router-dom';
import './Shop.css';

const Shop = ({ onAddToCart = () => {} }) => {
  const [sortBy, setSortBy] = useState('newest');
  const [allProducts, setAllProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(''); // ✅ FIX: Debounced search
  const [loading, setLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(12);
  const observerTarget = useRef(null);

  const location = useLocation();

  // ✅ FIX 1: Set category from URL params - also handle in initial state
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get('category');

    // Only update when there's an actual change
    const newCategory = categoryParam || 'all';
    setSelectedCategory(newCategory);
    setItemsToShow(12);
  }, [location.search]);

  // ✅ FIX 2: Search debounce - wait 500ms before fetching
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    fetchCategories();
    fetchBrands();
  }, []);

  // ✅ FIX 3: Use debouncedSearch, not searchTerm
  useEffect(() => {
    fetchProducts();
    setItemsToShow(12);
  }, [sortBy, selectedCategory, selectedBrand, debouncedSearch]);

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

  useEffect(() => {
    setDisplayedProducts(allProducts.slice(0, itemsToShow));
  }, [allProducts, itemsToShow]);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/categories.php`);
      const data = await response.json();
      if (data.success) {
        setCategories(data.data);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  // ✅ FIX 4: Brand fetch in separate function - clean code
  const fetchBrands = async () => {
    try {
      const res = await fetch(`${API_URL}/brands.php`);
      const json = await res.json();
      if (json.success) {
        setBrands(json.data || []);
      } else {
        setBrands(JSON.parse(localStorage.getItem('brands') || '[]'));
      }
    } catch (err) {
      const saved = JSON.parse(localStorage.getItem('brands') || '[]');
      setBrands(saved || []);
    }
  };

  // ✅ FIX: Client-side sort helper - fallback if API sort fails
  const sortProducts = (items, sort) => {
    const arr = [...items];
    switch (sort) {
      case 'price-low':
        return arr.sort((a, b) => parseFloat(a.price || 0) - parseFloat(b.price || 0));
      case 'price-high':
        return arr.sort((a, b) => parseFloat(b.price || 0) - parseFloat(a.price || 0));
      case 'rating':
        return arr.sort((a, b) => parseFloat(b.rating || 0) - parseFloat(a.rating || 0));
      case 'name':
        return arr.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
      case 'newest':
      default:
        return arr.sort((a, b) => {
          const dateA = new Date(a.created_at || a.createdAt || 0);
          const dateB = new Date(b.created_at || b.createdAt || 0);
          return dateB - dateA;
        });
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = `${API_URL}/products.php?sortBy=${sortBy}`;

      if (selectedCategory && selectedCategory !== 'all') {
        url += `&category=${encodeURIComponent(selectedCategory)}`; // ✅ FIX 5: encodeURIComponent
      }

      if (selectedBrand && selectedBrand !== 'all') {
        url += `&brand=${encodeURIComponent(selectedBrand)}`; // ✅ FIX 5: encodeURIComponent
      }

      if (debouncedSearch) { // ✅ FIX 6: Use debouncedSearch
        url += `&search=${encodeURIComponent(debouncedSearch)}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        let items = data.data;

        // ✅ FIX: Brand client-side filter - consistent comparison
        if (selectedBrand && selectedBrand !== 'all') {
          const brandLower = selectedBrand.toLowerCase().trim();
          items = items.filter(p => {
            const b = (p.brand || p.brand_name || p.manufacturer || '').toString().toLowerCase().trim();
            return b === brandLower;
          });
        }

        // ✅ FIX: Category client-side fallback filter
        if (selectedCategory && selectedCategory !== 'all') {
          const catLower = selectedCategory.toLowerCase().trim();
          const allSameCategory = items.every(p =>
            (p.category_slug || p.category || '').toString().toLowerCase().trim() === catLower
          );
          if (!allSameCategory) {
            items = items.filter(p => {
              const slug = (p.category_slug || p.category || '').toString().toLowerCase().trim();
              const name = (p.category_name || '').toString().toLowerCase().trim();
              return slug === catLower || name === catLower;
            });
          }
        }

        // ✅ FIX: Search client-side fallback - if API didn't handle search
        if (debouncedSearch && debouncedSearch.trim() !== '') {
          const searchLower = debouncedSearch.toLowerCase().trim();
          const isFiltered = items.some(p =>
            (p.name || '').toLowerCase().includes(searchLower) ||
            (p.description || '').toLowerCase().includes(searchLower)
          );
          // Skip if API already filtered, otherwise filter on client-side
          if (items.length === data.data.length) {
            items = items.filter(p =>
              (p.name || '').toLowerCase().includes(searchLower) ||
              (p.description || '').toLowerCase().includes(searchLower) ||
              (p.category_name || '').toLowerCase().includes(searchLower) ||
              (p.brand || p.brand_name || '').toLowerCase().includes(searchLower)
            );
          }
        }

        // ✅ FIX: Sort client-side fallback - if API didn't handle sort
        items = sortProducts(items, sortBy);

        setAllProducts(items);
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

  const handleProductClick = (product) => {
    const productLink = product.seo_url || product.slug || product.id;
    window.location.href = `/product/${productLink}`;
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  // ✅ FIX 9: When clearing category, also update URL properly
  const handleClearCategory = () => {
    setSelectedCategory('all');
    window.history.pushState({}, '', '/shop');
  };

  const activeCategoryName = categories.find(
    c => c.slug === selectedCategory || c.name?.toLowerCase() === selectedCategory?.toLowerCase()
  )?.name;

  return (
    <div className="shop-page" style={{ minHeight: '100vh', background: '#f5f7fa', paddingTop: '40px', paddingBottom: '60px' }}>
      <style>{`
        .shop-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .shop-header {
          margin-bottom: 40px;
          text-align: center;
        }

        .shop-header h1 {
          font-size: 2.8rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 10px;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .shop-header p {
          color: #64748b;
          font-size: 16px;
        }

        .filter-section {
          background: white;
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 30px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          align-items: center;
        }

        .filter-group {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .filter-group label {
          font-weight: 600;
          color: #0f172a;
          margin: 0;
          font-size: 14px;
          white-space: nowrap;
        }

        .filter-group input,
        .filter-group select {
          padding: 8px 12px;
          border: 2px solid #e2e8f0;
          border-radius: 6px;
          font-size: 14px;
          transition: all 0.3s ease;
          background: white;
          color: #333;
        }

        .filter-group input:focus,
        .filter-group select:focus {
          outline: none;
          border-color: #0ba0cd;
          box-shadow: 0 0 0 3px rgba(11, 160, 205, 0.1);
        }

        .filter-group input {
          min-width: 200px;
        }

        .filter-group select {
          min-width: 150px;
          cursor: pointer;
        }

        .filter-spacer {
          flex: 1;
        }

        .product-count {
          color: #64748b;
          font-size: 14px;
          font-weight: 500;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 40px;
        }

        .product-card {
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          height: 100%;
          cursor: pointer;
        }

        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 30px rgba(31, 58, 135, 0.15);
          border-color: #0ba0cd;
        }

        .product-image-wrapper {
          position: relative;
          width: 100%;
          height: 200px;
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .discount-badge,
        .bestseller-badge {
          position: absolute;
          border-radius: 6px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .discount-badge {
          top: 12px;
          left: 12px;
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
          color: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);
          padding: 0;
        }

        .discount-percent {
          font-size: 22px;
          font-weight: 900;
          line-height: 1;
          margin: 0;
        }

        .discount-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.5px;
          line-height: 1;
          margin-top: 2px;
        }

        .bestseller-badge {
          top: 12px;
          right: 12px;
          padding: 6px 12px;
          background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
          color: white;
        }

        .wishlist-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: white;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          transition: all 0.3s ease;
        }

        .wishlist-btn:hover {
          background: #dc2626;
          transform: scale(1.1);
        }

        .wishlist-btn:hover svg {
          color: white;
        }

        .product-body {
          padding: 12px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .product-name {
          font-size: 13px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 6px;
          line-height: 1.3;
          min-height: 26px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-category {
          font-size: 11px;
          color: #0ba0cd;
          font-weight: 600;
          margin-bottom: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .product-price-section {
          margin-bottom: 6px;
        }

        .product-price {
          font-size: 15px;
          font-weight: 800;
          color: #0ba0cd;
          display: inline-block;
        }

        .product-old-price {
          font-size: 11px;
          color: #94a3b8;
          text-decoration: line-through;
          margin-left: 6px;
        }

        .product-savings {
          display: block;
          font-size: 10px;
          color: #dc2626;
          font-weight: 700;
          margin-top: 4px;
          padding-top: 4px;
          border-top: 1px solid #fee2e2;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 6px;
        }

        .stars {
          display: flex;
          gap: 2px;
          color: #fbbf24;
          font-size: 12px;
        }

        .rating-count {
          font-size: 11px;
          color: #64748b;
        }

        .product-status {
          display: inline-block;
          padding: 3px 6px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 700;
          margin-bottom: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .status-in-stock {
          background: #dcfce7;
          color: #166534;
        }

        .status-low-stock {
          background: #fef3c7;
          color: #92400e;
        }

        .status-out-of-stock {
          background: #fee2e2;
          color: #991b1b;
        }

        .add-to-cart-btn {
          width: 100%;
          padding: 9px;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          border: none;
          border-radius: 6px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 13px;
          margin-top: auto;
        }

        .add-to-cart-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(31, 58, 135, 0.3);
        }

        .add-to-cart-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .empty-state {
          text-align: center;
          padding: 60px 30px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
        }

        .empty-state h4 {
          color: #0f172a;
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .empty-state p {
          color: #64748b;
          margin: 0;
        }

        .loading-spinner {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 400px;
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid #e2e8f0;
          border-top-color: #0ba0cd;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .active-filter-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 600;
        }

        .active-filter-tag button {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          font-size: 16px;
          padding: 0;
          line-height: 1;
          opacity: 0.8;
        }

        .active-filter-tag button:hover {
          opacity: 1;
        }

        @media (max-width: 1200px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .shop-header h1 {
            font-size: 2rem;
          }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
          }

          .filter-section {
            flex-direction: column;
            gap: 12px;
          }

          .filter-group {
            width: 100%;
          }

          .filter-group input,
          .filter-group select {
            width: 100%;
          }

          .product-image-wrapper {
            height: 180px;
          }

          .product-body {
            padding: 11px;
          }
        }

        @media (max-width: 480px) {
          .products-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .product-image-wrapper {
            height: 150px;
          }

          .product-name {
            font-size: 12px;
          }

          .product-body {
            padding: 10px;
          }
        }
      `}</style>

      <div className="shop-container">
        <div className="shop-header">
          <h1>
            {activeCategoryName ? `${activeCategoryName} Products` : 'Shop All Products'}
          </h1>
          <p>Browse our complete collection of electrical products</p>
        </div>

        {selectedCategory !== 'all' && activeCategoryName && (
          <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: '#64748b', fontSize: '14px' }}>Filtering by:</span>
            <span className="active-filter-tag">
              📁 {activeCategoryName}
              <button onClick={handleClearCategory} title="Clear filter">×</button>
            </span>
          </div>
        )}

        {/* Filter Section */}
        <div className="filter-section">
          <div className="filter-group">
            <label>Search</label>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label>Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                // ✅ FIX 10: When dropdown changes, also update URL
                if (e.target.value !== 'all') {
                  window.history.pushState({}, '', `/shop?category=${e.target.value}`);
                } else {
                  window.history.pushState({}, '', '/shop');
                }
              }}
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.slug}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Brand</label>
            <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
              <option value="all">All Brands</option>
              {brands && brands.length > 0 && brands.map(b => (
                // ✅ FIX 11: Keep value and comparison consistent - use only b.name
                <option key={b.id} value={b.name}>{b.name}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Sort By</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>

          <div className="filter-spacer"></div>
          <div className="product-count">
            Found: <strong>{allProducts.length}</strong> products
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
          </div>
        ) : displayedProducts.length > 0 ? (
          <>
            <div className="products-grid">
              {displayedProducts.map((product) => {
                // Calculate discount from old_price and price, with compare_price fallback
                const discount = product.discount_percentage > 0 
                  ? product.discount_percentage 
                  : calculateDiscount(product.old_price || product.compare_price, product.price);
                
                return (
                <div
                  key={product.id}
                  className="product-card"
                  onClick={() => handleProductClick(product)}
                >
                  <div className="product-image-wrapper">
                    <img
                      src={getImageUrl(product.image) || 'https://via.placeholder.com/280x200?text=Product'}
                      alt={product.name}
                      className="product-image"
                      onError={(e) => e.target.src = 'https://via.placeholder.com/280x200?text=Product'}
                    />
                    {discount > 0 && (
                      <div className="discount-badge">
                        <div className="discount-percent">{discount}%</div>
                        <div className="discount-label">OFF</div>
                      </div>
                    )}
                    {product.is_bestseller && (
                      <div className="bestseller-badge">BESTSELLER</div>
                    )}
                    <button
                      className="wishlist-btn"
                      onClick={(e) => e.stopPropagation()}
                      title="Add to wishlist"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                      </svg>
                    </button>
                  </div>

                  <div className="product-body">
                    <div className="product-category">
                      {product.category_name}
                      {product.subcategory_id && product.subcategory_name && (
                        <span style={{ marginLeft: '6px', fontSize: '0.85em', opacity: 0.8 }}>
                          → {product.subcategory_name}
                        </span>
                      )}
                    </div>
                    <h5 className="product-name">{product.name}</h5>

                    <div className="product-rating">
                      <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <span key={i}>{i < Math.floor(product.rating || 0) ? '★' : '☆'}</span>
                        ))}
                      </div>
                      <span className="rating-count">{product.rating || 0}</span>
                    </div>

                    <div className="product-price-section">
                      <span className="product-price">₹{parseFloat(product.price).toFixed(2)}</span>
                      {(product.old_price || product.compare_price) && (
                        <span className="product-old-price">₹{parseFloat(product.old_price || product.compare_price).toFixed(2)}</span>
                      )}
                      {discount > 0 && (
                        <div className="product-savings">Save {calculateSavings(product.old_price || product.compare_price, product.price)}</div>
                      )}
                    </div>

                    <div>
                      <span className={`product-status ${
                        product.status === 'In Stock' ? 'status-in-stock' :
                        product.status === 'Low Stock' ? 'status-low-stock' :
                        'status-out-of-stock'
                      }`}>
                        {product.status}
                      </span>
                    </div>

                    <button
                      className="add-to-cart-btn"
                      onClick={(e) => handleAddToCart(e, product)}
                      disabled={product.status === 'Out of Stock'}
                    >
                      {product.status === 'Out of Stock' ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              );
              })}
            </div>

            {displayedProducts.length < allProducts.length && (
              <div ref={observerTarget} style={{ display: 'flex', justifyContent: 'center', padding: '40px 20px', marginTop: '20px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div className="spinner" style={{ width: '40px', height: '40px', margin: '0 auto 15px' }}></div>
                  <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>Loading more products...</p>
                </div>
              </div>
            )}

            {displayedProducts.length === allProducts.length && allProducts.length > 0 && (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: '#64748b', fontSize: '14px' }}>
                ✅ All {allProducts.length} products loaded
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <h4>No Products Found</h4>
            <p>Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;