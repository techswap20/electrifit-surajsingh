import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, X, ChevronDown } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo1 from '../../assets/logo.gif';
import { getImageUrl } from '../../utils/imageHelper';
import { API_URL } from '../../config/api';

const Header = ({ onProfileClick, onSearch, cartCount = 0 }) => {
  const [searchInput, setSearchInput] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [pagesDropdownOpen, setPagesDropdownOpen] = useState(false);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [categoriesMenuOpen, setCategoriesMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [hoverTimeoutId, setHoverTimeoutId] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const navigate = useNavigate();

  const clearHoverTimeout = () => {
    if (hoverTimeoutId) {
      clearTimeout(hoverTimeoutId);
      setHoverTimeoutId(null);
    }
  };

  const openShopMenu = () => {
    clearHoverTimeout();
    setShopMenuOpen(true);
  };

  const scheduleCloseShopMenu = () => {
    clearHoverTimeout();
    const timeout = setTimeout(() => {
      setShopMenuOpen(false);
    }, 130);
    setHoverTimeoutId(timeout);
  };

  React.useEffect(() => {
    return () => {
      clearHoverTimeout();
    };
  }, []);

  const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true' || localStorage.getItem('userId');
  const userName = localStorage.getItem('userName') || 'User';

  const resolveMediaUrl = (path) => {
    if (!path) return '/bulb-1.avif';
    if (path.startsWith('http') || path.startsWith('data:')) return path;
    if (path.startsWith('/assets/')) return path.replace('/assets/', '/'); // goal: public/ dir
    if (path.startsWith('/')) return path; // Public folder paths
    if (path.startsWith('uploads/')) return getImageUrl(path);
    return `/${path}`;
  };

  const getPaddedProducts = (products) => {
    const list = products.slice(0, 8);
    while (list.length < 8) list.push(null);
    return list;
  };

  const renderProductCard = (product, index) => {
    if (!product) {
      return (
        <div key={`empty-${index}`} className="mega-product-card placeholder">
          <div className="placeholder-image" />
          <div className="placeholder-text" />
        </div>
      );
    }

    return (
      <Link
        key={product.id}
        to={`/product/${product.seo_url || product.slug || product.id}`}
        className="mega-product-card"
        onClick={() => setMobileMenuOpen(false)}
      >
        <img src={resolveMediaUrl(product.image)} alt={product.name} />
        <div className="mega-product-card-info">
          <div className="mega-product-card-title">{product.name}</div>
          <div className="mega-product-card-price">₹{product.price?.toFixed ? product.price.toFixed(2) : product.price}</div>
        </div>
      </Link>
    );
  };

  const handleLogout = () => {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('user');
    setUserDropdownOpen(false);
    alert('✅ Logged out successfully!');
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput);
      navigate(`/search?q=${searchInput}`);
      setSearchInput('');
      setMobileMenuOpen(false);
    }
  };

  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${API_URL}/categories.php`);
        const json = await res.json();
        if (json.success) setCategories(json.data || []);
      } catch (err) {
        console.error('Categories load failed', err);
      }
    };

    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/products.php?limit=1000`);
        const json = await res.json();
        if (json.success) {
          const data = json.data || [];
          setAllProducts(data); // Store all products for search
          const sectionIncludes = (value, target) => {
            if (!value) return false;
            if (Array.isArray(value)) return value.some((x) => String(x).toLowerCase().includes(target));
            return String(value).toLowerCase().includes(target);
          };

          const top = data.filter((item) => sectionIncludes(item.home_sections, 'top')).slice(0, 8);
          const featured = data.filter((item) => sectionIncludes(item.home_sections, 'featured') || sectionIncludes(item.home_sections, 'lightning')).slice(0, 8);

          const topFallback = top.length ? top : data.slice(0, 8);
          const featuredFallback = featured.length ? featured : data.filter((item) => !top.includes(item)).slice(0, 8);

          setTopProducts(topFallback);
          setFeaturedProducts(featuredFallback.length ? featuredFallback : data.slice(0, 8));
        }
      } catch (err) {
        console.error('Products load failed', err);
      }
    };

    fetchCategories();
    fetchProducts();
  }, []);

  // Handle search input and show dropdown
  useEffect(() => {
    if (searchInput.trim().length > 0) {
      const filtered = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchInput.toLowerCase()) ||
        product.sku?.toLowerCase().includes(searchInput.toLowerCase())
      ).slice(0, 8); // Limit to 8 results
      setSearchResults(filtered);
      setShowSearchDropdown(true);
    } else {
      setSearchResults([]);
      setShowSearchDropdown(false);
    }
  }, [searchInput, allProducts]);

  const handleSearchSelect = (product) => {
    navigate(`/product/${product.seo_url || product.slug || product.id}`);
    setSearchInput('');
    setShowSearchDropdown(false);
  };


  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
      backgroundColor: '#1f3a87'
    }}>
      <style>{`
        .header-wrapper {
          max-width: 1150px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .header-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 0;
          gap: 20px;
        }

        .logo-section {
          flex-shrink: 0;
          background: white;
          padding: 0;
          border-radius: 6px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .logo-section img {
          height: auto;
          width: 75px;
        }

        .search-section {
          flex: 1;
          max-width: 500px;
        }

        .search-box {
          display: flex;
          align-items: center;
          background: white;
          border-radius: 4px;
          padding: 8px 12px;
          border: none;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .search-box:focus-within {
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
        }

        .search-box input {
          flex: 1;
          border: none;
          background: transparent;
          outline: none;
          font-size: 14px;
          padding: 0 12px;
          color: #333;
        }

        .search-box input::placeholder {
          color: #999;
        }

        .search-icon {
          color: #999;
          cursor: pointer;
        }

        .search-section {
          position: relative;
        }

        .search-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border: 1px solid #e2e8f0;
          border-top: none;
          border-radius: 0 0 4px 4px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          max-height: 400px;
          overflow-y: auto;
          z-index: 99999;
          margin-top: -4px;
        }

        .search-dropdown-item {
          display: flex;
          align-items: center;
          padding: 10px 12px;
          border-bottom: 1px solid #f0f0f0;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .search-dropdown-item:hover {
          background-color: #f8f9fa;
        }

        .search-dropdown-item:last-child {
          border-bottom: none;
        }

        .search-dropdown-item-image {
          width: 40px;
          height: 40px;
          object-fit: cover;
          border-radius: 4px;
          margin-right: 12px;
          flex-shrink: 0;
          background-color: #f0f0f0;
        }

        .search-dropdown-item-info {
          flex: 1;
          min-width: 0;
        }

        .search-dropdown-item-name {
          font-size: 14px;
          font-weight: 500;
          color: #1f3a87;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 4px;
        }

        .search-dropdown-item-price {
          font-size: 12px;
          color: #0ba0cd;
          font-weight: 600;
        }

        .actions-section {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .action-btn {
          position: relative;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.3s ease;
          color: white;
        }

        .action-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
        }

        .user-menu-wrapper {
          position: relative;
        }

        .user-dropdown-menu {
          position: absolute;
          top: 100%;
          right: 0;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          min-width: 280px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          transform: translateY(-10px);
          z-index: 2000;
          margin-top: 8px;
          overflow: hidden;
        }

        .user-menu-wrapper:hover .user-dropdown-menu,
        .user-dropdown-menu.open {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .user-dropdown-header {
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          padding: 16px;
          border-bottom: 2px solid #e2e8f0;
        }

        .user-dropdown-header .user-name {
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 4px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .user-dropdown-header .user-avatar {
          width: 32px;
          height: 32px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          flex-shrink: 0;
        }

        .user-dropdown-header .user-email {
          font-size: 12px;
          opacity: 0.9;
          margin-top: 4px;
        }

        .user-dropdown-links {
          padding: 8px 0;
        }

        .user-dropdown-links a,
        .user-dropdown-links button {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 12px 16px;
          border: none;
          background: transparent;
          color: #333;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          border-bottom: 1px solid #f0f0f0;
        }

        .user-dropdown-links a:last-child,
        .user-dropdown-links button:last-child {
          border-bottom: none;
        }

        .user-dropdown-links a:hover,
        .user-dropdown-links button:hover {
          background: #f8fafc;
          color: #0ba0cd;
          padding-left: 20px;
        }

        .user-dropdown-links a svg,
        .user-dropdown-links button svg {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
          color: inherit;
        }

        .logout-btn {
          background: #fee2e2 !important;
          color: #dc2626 !important;
          border-top: 2px solid #e2e8f0 !important;
          border-radius: 0 !important;
          padding: 12px 16px !important;
          font-weight: 600 !important;
        }

        .logout-btn:hover {
          background: #fecaca !important;
          color: #b91c1c !important;
        }

        .cart-badge {
          position: absolute;
          top: -8px;
          right: -8px;
          background: #ff5252;
          color: white;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: bold;
        }

        .nav-section {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 40px;
          padding: 16px 0;
          background: white;
          border-radius: 0;
          margin: 0;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          width: 100vw;
          margin-left: calc(-50vw + 50%);
          margin-top: 0;
          z-index: 1500;
        }

        .nav-dropdown {
          position: static;
          display: flex;
          align-items: center;
          gap: 6px;
          margin: 0;
        }

        .nav-links {
          display: flex;
          gap: 40px;
          justify-content: flex-start;
          align-items: center;
          width: 100%;
          max-width: 1150px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .nav-links a {
          color: #1f3a87;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 0.5px;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-links a:hover {
          color: #0ba0cd;
        }

        .nav-dropdown {
          position: relative;
          display: flex;
          align-items: center;
          gap: 6px;
          margin: 0;
        }

        .dropdown-toggle {
          color: #1f3a87;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 0.5px;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
        }

        .dropdown-toggle:hover {
          color: #0ba0cd;
        }

        .dropdown-menu-custom {
          position: absolute;
          top: 100%;
          left: 0;
          background: white;
          border: 1px solid #e0e0e0;
          border-radius: 6px;
          min-width: 180px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          transform: translateY(-10px);
          z-index: 99999;
          margin-top: 8px;
        }

        .nav-dropdown:hover .dropdown-menu-custom {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-menu-custom a {
          display: block;
          padding: 12px 16px;
          color: #1f3a87;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.2s ease;
          border-bottom: 1px solid #f0f0f0;
        }

        .dropdown-menu-custom a:last-child {
          border-bottom: none;
        }

        .dropdown-menu-custom a:hover {
          background: #f5f5f5;
          color: #0ba0cd;
          padding-left: 20px;
        }

        .nav-dropdown {
          position: relative;
        }

        .mega-menu {
          position: absolute;
          top: calc(100% + 4px);
          left: 36vw;
          width: 100vw;
          max-width: 100vw;
          transform: translateX(-50%);
          background: #ffffff;
          border: 1px solid #e2e8f0;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          z-index: 9999;
          display: block;
          padding: 14px 0;
          box-sizing: border-box;
          overflow: visible;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }

        .mega-menu-inner {
          width: min(1150px, 100%);
          max-width: 1150px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 40%) minmax(0, 40%) minmax(0, 20%);
          gap: 14px;
          align-items: start;
        }

        .mega-column {
          background: #ffffff;
          border: 1px solid #f0f4f8;
          border-radius: 8px;
          padding: 16px;
          box-sizing: border-box;
          min-height: 240px;
          width: 100%;
          max-width: none;
        }

        .mega-column:last-child {
          width: 100%;
          max-width: none;
        }

        .mega-column-full {
          flex: 1 1 100%;
          background: #ffffff;
          border: 1px solid #f0f4f8;
          border-radius: 8px;
          padding: 10px;
          box-sizing: border-box;
        }

        .nav-section .nav-dropdown:hover .mega-menu {
          display: block !important;
        }

        @media (max-width: 1024px) {
          .nav-section .mega-menu {
            position: static;
            width: 100%;
            transform: none;
            border: 1px solid #e2e8f0;
            margin-top: 8px;
            padding: 12px 16px;
            gap: 12px;
          }

          .mega-column,
          .mega-column-full {
            width: 100%;
            border: none;
            margin-bottom: 8px;
            padding: 8px;
          }

          .product-grid,
          .product-list {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 8px;
          }

          .categories-grid {
            grid-template-columns: repeat(3, minmax(100px, 1fr));
          }

          .mega-category-card {
            min-height: 84px;
          }
        }

        @media (max-width: 768px) {
          .nav-section .mega-menu {
            position: static;
            min-width: 100%;
            border: 1px solid #e2e8f0;
            margin-top: 8px;
            padding: 8px;
            gap: 8px;
          }

          .product-grid,
          .product-list {
            grid-template-columns: repeat(1, minmax(0, 1fr));
            gap: 8px;
          }

          .categories-grid {
            grid-template-columns: repeat(2, minmax(100px, 1fr));
          }

          .mega-category-card {
            min-height: 80px;
            padding: 6px;
          }

          .mega-category-card img {
            width: 28px;
            height: 28px;
          }

          .mega-category-card div {
            font-size: 11px;
          }
        }

        .chevron-icon {
          display: inline-block;
          margin-left: 4px;
        }

        .mega-column,
        .mega-column-full {
          background: #ffffff;
          padding: 12px;
          border: 1px solid #f0f4f8;
          border-radius: 6px;
          min-height: 200px;
          width: 100%;
          max-width: none;
          box-sizing: border-box;
        }

        .mega-column-full {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          gap: 12px;
        }

        .mega-title {
          font-size: 16px;
          font-weight: 800;
          color: #0e3f90;
          margin-bottom: 16px;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          padding-bottom: 8px;
          width: 100%;
        }

        .mega-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 3px;
          background: linear-gradient(90deg, #0ba0cd, #1597d2);
          border-radius: 2px;
        }

        .mega-item {
          display: block;
          margin-bottom: 8px;
          color: #234e8b;
          text-decoration: none;
          font-size: 13px;
          transition: color 0.2s ease;
        }

        .mega-item:hover {
          color: #0b7fdd;
        }

        .product-grid,
        .product-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          align-items: stretch;
        }

        .mega-product-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #f8fafc;
          border: 1px solid #e7edf8;
          border-radius: 8px;
          text-decoration: none;
          color: #1f3a87;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
          width: 100%;
          box-sizing: border-box;
        }

        .mega-product-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 16px rgba(31, 58, 135, 0.15);
          border-color: #0ba0cd;
        }

        .mega-product-card img {
          width: 86px;
          height: 86px;
          object-fit: contain;
          border-radius: 6px;
          background: #ffffff;
          padding: 8px;
          flex-shrink: 0;
        }

        .mega-product-card-info {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 6px;
          text-align: left;
          min-width: 0;
          width: 100%;
        }

        .mega-product-card-title {
          font-size: 14px;
          font-weight: 700;
          color: #1f3a87;
          line-height: 1;
          overflow-wrap: anywhere;
          white-space: normal;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          max-height: 2.4em;
        }

        .mega-product-card-price {
          font-size: 15px;
          font-weight: 700;
          color: #0b3f8f;
          white-space: nowrap;
          margin-top: 12px;
        }

        .mega-product-row:hover {
          transform: translateY(-1px);
          box-shadow: 0 3px 8px rgba(31, 58, 135, 0.15);
          border-color: #0ba0cd;
        }

        .mega-product-row img {
          width: 60px;
          height: 60px;
          object-fit: contain;
          border-radius: 4px;
          flex-shrink: 0;
        }

        .mega-product-row-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
          min-width: 0;
        }

        .mega-product-row-title {
          font-size: 13px;
          font-weight: 600;
          color: #1f3a87;
          white-space: normal;
          overflow-wrap: anywhere;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          line-height: 1.2;
          margin-bottom: 2px;
        }

        .mega-product-row-price {
          font-size: 14px;
          font-weight: 700;
          color: #0b3f8f;
        }

        .placeholder {
          border-color: #e5e7eb;
          background: #f9fafb;
          opacity: 0.7;
        }

        .placeholder-image {
          width: 100%;
          height: 120px;
          background: #e2e8f0;
          border-radius: 4px;
        }

        .placeholder-text {
          width: 80%;
          height: 16px;
          background: #e2e8f0;
          border-radius: 4px;
          margin-top: 8px;
        }

        .product-name {
          font-size: 10px;
          font-weight: 600;
          color: #0e3f90;
          text-align: left;
          line-height: 1.1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          flex: 1;
        }

        .product-price {
          font-size: 11px;
          font-weight: 700;
          color: #1597d2;
          white-space: nowrap;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(110px, 1fr));
          gap: 10px;
          align-items: stretch;
          width: 92%;
          margin: 0 auto;
          margin-left: 0%;
          padding: 4px 0 0;
        }

        .mega-category-card {
          background: #f7fbff;
          border: 1px solid #dde7f3;
          border-radius: 10px;
          padding: 0;
          text-decoration: none;
          color: #1f3a87;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          transition: all 0.25s ease;
          min-height: 100px;
          max-height: 120px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 1px 10px rgba(31, 58, 135, 0.1);
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .mega-category-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.35), rgba(255, 255, 255, 0.2));
          opacity: 0.8;
          transition: opacity 0.25s ease;
        }

        .mega-category-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 22px rgba(31, 58, 135, 0.25);
          border-color: #0ba0cd;
        }

        .mega-category-card .category-title {
          position: relative;
          z-index: 2;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.75px;
          margin: 10px 8px 10px;
          color: #ffffff;
          text-align: center;
          line-height: 1.1;
          background: rgba(8, 48, 112, 0.45);
          padding: 4px 6px;
          border-radius: 4px;
        }

        .mega-category-card .category-title:hover,
        .mega-category-card:hover .category-title {
          background: rgba(9, 68, 150, 0.6);
        }

        .mega-empty {
          color: #777;
          font-size: 13px;
        }

        .admin-btn {
          background: #0066cc;
          color: white;
          border: none;
          padding: 6px 16px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.5px;
          transition: background 0.2s ease;
          margin-left: auto;
        }

        .admin-btn:hover {
          background: #0052a3;
        }

        .menu-toggle {
          display: none;
          border: none;
          background: transparent;
          padding: 8px;
          cursor: pointer;
          color: white;
        }

        @media (max-width: 768px) {
          .header-top {
            gap: 12px;
            flex-wrap: wrap;
          }

          .search-section {
            max-width: none;
            order: 3;
            flex: 1;
          }

          .logo-section {
            order: 1;
          }

          .actions-section {
            order: 2;
          }

          .menu-toggle {
            display: flex;
          }

          .nav-section {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border-bottom: none;
            flex-direction: column;
            gap: 12px;
            padding: 28px;
            margin-top: 10px;
            z-index: 999;
            border-radius: 0;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            width: 100%;
            margin-left: 0;
            margin-right: 0;
          }

          .main-nav {
            display: none;
          }

          .nav-section.open {
            display: flex;
          }

          .nav-links {
            flex-direction: column;
            gap: 12px !important;
            width: 100%;
            max-width: none;
          }

          .nav-links a {
            font-size: 15px;
          }

          .admin-btn {
            margin-left: 0;
            width: 100%;
          }
        }
      `}</style>

      <div className="header-wrapper">
        {/* Top Section */}
        <div className="header-top">
          {/* Logo */}
          <Link to="/" className="logo-section">
            <img src={logo1} alt="Electrifit Logo" />
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="search-section">
            <div className="search-box">
              <input
                type="text"
                placeholder="What 4 keyword do u search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
              <Search size={18} className="search-icon" onClick={handleSearch} />
            </div>
            {/* Search Dropdown */}
            {showSearchDropdown && searchResults.length > 0 && (
              <div className="search-dropdown">
                {searchResults.map(product => (
                  <div
                    key={product.id}
                    className="search-dropdown-item"
                    onClick={() => handleSearchSelect(product)}
                  >
                    <img
                      src={product.image ? getImageUrl(product.image) : '/bulb-1.avif'}
                      alt={product.name}
                      className="search-dropdown-item-image"
                    />
                    <div className="search-dropdown-item-info">
                      <div className="search-dropdown-item-name">{product.name}</div>
                      <div className="search-dropdown-item-price">₹{parseFloat(product.price)?.toFixed(2) || '0.00'}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </form>

          {/* Actions */}
          <div className="actions-section">
            <Link to="/favorites" className="action-btn" title="Favorites">
              <Heart size={20} />
            </Link>
            <Link to="/cart" className="action-btn" title="Shopping Cart">
              <ShoppingCart size={20} />
              {cartCount > 0 && <div className="cart-badge">{cartCount}</div>}
            </Link>

            {/* User Account Dropdown */}
            {isLoggedIn ? (
              <div className="user-menu-wrapper">
                <button
                  className="action-btn"
                  title="Account"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                >
                  <User size={20} />
                </button>
                <div className={`user-dropdown-menu ${userDropdownOpen ? 'open' : ''}`}>
                  <div className="user-dropdown-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div className="user-avatar">👤</div>
                      <div>
                        <div className="user-name">{userName}</div>
                        <div className="user-email">{localStorage.getItem('userEmail') || 'user@email.com'}</div>
                      </div>
                    </div>
                  </div>
                  <div className="user-dropdown-links">
                    <Link
                      to="/my-orders?tab=orders"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"></path><path d="M6 4h12"></path><path d="M6 20h12"></path></svg>
                      My Orders
                    </Link>
                    <Link
                      to="/my-orders?tab=profile"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                      Account Settings
                    </Link>
                    <Link
                      to="/favorites"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                      My Wishlist
                    </Link>
                    <button
                      className="logout-btn"
                      onClick={handleLogout}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-out"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button className="action-btn" onClick={onProfileClick} title="Account">
                <User size={20} />
              </button>
            )}

            <button
              className="menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Unified Navigation */}
        <nav className={`nav-section ${mobileMenuOpen ? 'open' : ''}`}>
          <div className="nav-links">
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>HOME</Link>
            <div
              className="nav-dropdown"
              onMouseEnter={openShopMenu}
              onMouseLeave={scheduleCloseShopMenu}
            >
              <div className="dropdown-toggle">SHOP<ChevronDown size={14} className="chevron-icon" /></div>
              {shopMenuOpen && (
                <div
                  className="mega-menu"
                  onMouseEnter={openShopMenu}
                  onMouseLeave={scheduleCloseShopMenu}
                >
                  <div className="mega-menu-inner">
                    <div className="mega-column">
                      <div className="mega-title">Top Products</div>
                      <div className="product-list">
                        {getPaddedProducts(topProducts).map((p, idx) => renderProductCard(p, idx))}
                      </div>
                    </div>

                    <div className="mega-column">
                      <div className="mega-title">Featured Products</div>
                      <div className="product-list">
                        {getPaddedProducts(featuredProducts).map((p, idx) => renderProductCard(p, idx))}
                      </div>
                    </div>

                    <div className="mega-column">
                      <div className="mega-title">Quick Links</div>
                      <Link to="/shop" className="mega-item" onClick={() => setMobileMenuOpen(false)}>All products</Link>
                      <Link to="/categories" className="mega-item" onClick={() => setMobileMenuOpen(false)}>All categories</Link>
                      <Link to="/brands" className="mega-item" onClick={() => setMobileMenuOpen(false)}>Brands</Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div
              className="nav-dropdown"
              onMouseEnter={() => {
                clearHoverTimeout();
                setCategoriesMenuOpen(true);
              }}
              onMouseLeave={() => {
                const timeout = setTimeout(() => {
                  setCategoriesMenuOpen(false);
                }, 130);
                setHoverTimeoutId(timeout);
              }}
            >
              <div className="dropdown-toggle">CATEGORIES<ChevronDown size={14} className="chevron-icon" /></div>
              {categoriesMenuOpen && (
                <div
                  className="mega-menu"
                  onMouseEnter={() => {
                    clearHoverTimeout();
                    setCategoriesMenuOpen(true);
                  }}
                  onMouseLeave={() => {
                    const timeout = setTimeout(() => {
                      setCategoriesMenuOpen(false);
                    }, 130);
                    setHoverTimeoutId(timeout);
                  }}
                >
                  <div className="mega-column-full">
                  <div className="mega-title">All Categories</div>
                  {categories.length ? (
                    <div className="categories-grid">
                      {categories.map((c) => (
                        <Link
                          key={c.id}
                          to={`/categories/${c.slug}`}
                          className="category-card mega-category-card"
                          onClick={() => setMobileMenuOpen(false)}
                          style={{
                            backgroundImage: `url(${resolveMediaUrl(c.image_url)})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat'
                          }}
                        >
                          <div className="category-title">{c.name}</div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="mega-empty">No categories</div>
                  )}
                </div>
                </div>
              )}
            </div>
            <div className="nav-dropdown">
              <div className="dropdown-toggle">
                PAGES <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down chevron-icon" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
              </div>
              <div className="dropdown-menu-custom">
                <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
                <Link to="/faq" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
                <Link to="/terms" onClick={() => setMobileMenuOpen(false)}>Terms & Conditions</Link>
                <Link to="/privacy" onClick={() => setMobileMenuOpen(false)}>Privacy Policy</Link>
              </div>
            </div>
            <Link to="/contactus" onClick={() => setMobileMenuOpen(false)}>CONTACT US</Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
