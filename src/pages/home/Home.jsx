import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Truck, CreditCard, RotateCcw, Headphones } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Slider from '../../components/Slider';
import CenterWrapper from '../../components/CenterWrapper';
import BrandsSlider from '../../components/BrandsSlider';
import { getImageUrl } from '../../utils/imageHelper';
import { API_URL } from '../../config/api';

const Home = ({ onAddToCart }) => {
  const categoryGridRef = useRef(null);
  const [sliders, setSliders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [lightningDeals, setLightningDeals] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [promoHeroBanner, setPromoHeroBanner] = useState(null);
  const [featuredSectionBanner, setFeaturedSectionBanner] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    setLoading(true);
    try {
      console.log('API_URL:', API_URL);

      try {
        const slidersRes = await fetch(`${API_URL}/sliders.php`);
        if (!slidersRes.ok) throw new Error(`HTTP ${slidersRes.status}`);
        const slidersData = await slidersRes.json();
        if (slidersData.success) setSliders(slidersData.data);
      } catch (e) { console.error('❌ Sliders fetch error:', e.message); }

      try {
        const categoriesRes = await fetch(`${API_URL}/categories.php`);
        if (!categoriesRes.ok) throw new Error(`HTTP ${categoriesRes.status}`);
        const categoriesData = await categoriesRes.json();
        if (categoriesData.success) setCategories(categoriesData.data);
      } catch (e) { console.error('❌ Categories fetch error:', e.message); }

      try {
        const brandsRes = await fetch(`${API_URL}/brands.php`);
        if (!brandsRes.ok) throw new Error(`HTTP ${brandsRes.status}`);
        const brandsData = await brandsRes.json();
        if (brandsData.success) setBrands(brandsData.data || []);
      } catch (e) { console.error('❌ Brands fetch error:', e.message); }

      try {
        const heroBannerRes = await fetch(`${API_URL}/Banners.php?active=1&type=custom`);
        if (!heroBannerRes.ok) throw new Error(`HTTP ${heroBannerRes.status}`);
        const heroBannerData = await heroBannerRes.json();
        if (heroBannerData.success && heroBannerData.data && heroBannerData.data.length > 0) {
          setPromoHeroBanner(heroBannerData.data[0]);
        }
      } catch (e) { console.error('❌ Promo hero banner fetch error:', e.message); }

      try {
        const featuredBannerRes = await fetch(`${API_URL}/Banners.php?active=1&type=featured`);
        if (!featuredBannerRes.ok) throw new Error(`HTTP ${featuredBannerRes.status}`);
        const featuredBannerData = await featuredBannerRes.json();
        if (featuredBannerData.success && featuredBannerData.data && featuredBannerData.data.length > 0) {
          setFeaturedSectionBanner(featuredBannerData.data[0]);
        }
      } catch (e) { console.error('❌ Featured section banner fetch error:', e.message); }

      try {
        const productsUrl = `${API_URL}/products.php?limit=100`;
        const productsRes = await fetch(productsUrl);
        if (!productsRes.ok) throw new Error(`HTTP ${productsRes.status}`);
        const productsData = await productsRes.json();
        if (productsData.success && productsData.data) {
          const all = productsData.data.map(p => {
            try {
              p.home_sections = p.home_sections ? (typeof p.home_sections === 'string' ? JSON.parse(p.home_sections) : p.home_sections) : [];
            } catch (err) { p.home_sections = []; }
            return p;
          });
          setLightningDeals(all.filter(p => (p.home_sections || []).includes('lightning_deals')).slice(0, 8));
          setFeaturedProducts(all.filter(p => (p.home_sections || []).includes('featured')).slice(0, 8));
        }
      } catch (e) { console.error('❌ Products fetch error for homepage sections:', e.message); }
    } catch (error) {
      console.error('❌ Error fetching home data:', error);
    } finally {
      setLoading(false);
    }
  };

  const testimonials = [
    { id: 1, name: 'Rajesh Kumar', rating: 5, text: 'Excellent quality products and fast delivery. Highly recommended!', location: 'Mumbai' },
    { id: 2, name: 'Priya Singh', rating: 5, text: 'Best electrical supplies store. Great customer service and competitive prices.', location: 'Delhi' },
    { id: 3, name: 'Amit Patel', rating: 4.5, text: 'Good variety of products. Will definitely order again.', location: 'Bangalore' },
    { id: 4, name: 'Sneha Desai', rating: 5, text: 'Very satisfied with the purchase. Products are original and durable.', location: 'Pune' },
  ];

  const scrollCategory = (dir) => {
    if (categoryGridRef.current) {
      const cardWidth = 220;
      const gap = 20;
      categoryGridRef.current.scrollBy({ left: dir * (cardWidth + gap), behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(11,160,205,0.4); }
          50% { box-shadow: 0 0 0 12px rgba(11,160,205,0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes brandFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes bannerPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.85; }
        }
        @keyframes arrowBounce {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(5px); }
        }

        .hero-slider { width: 100%; margin-bottom: 0; }

        .section-title {
          font-size: 32px;
          font-weight: 700;
          color: #1f3a87;
          margin-bottom: 40px;
          position: relative;
          padding-bottom: 16px;
        }
        .section-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #1f3a87, #0ba0cd);
          border-radius: 2px;
        }

        /* ── CATEGORY SCROLL ── */
        .category-scroll-wrapper { position: relative; }

        .category-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          border: none;
          color: white;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 16px rgba(31,58,135,0.35);
          transition: all 0.3s ease;
        }
        .category-arrow:hover {
          transform: translateY(-50%) scale(1.12);
          box-shadow: 0 8px 24px rgba(11,160,205,0.4);
        }
        .category-arrow.left { left: -22px; }
        .category-arrow.right { right: -22px; }

        .category-grid {
          display: flex;
          gap: 20px;
          overflow-x: auto;
          overflow-y: hidden;
          scroll-behavior: smooth;
          padding: 20px 4px;
          -webkit-overflow-scrolling: touch;
          scroll-snap-type: x mandatory;
        }
        .category-grid::-webkit-scrollbar { display: none; }
        .category-grid { -ms-overflow-style: none; scrollbar-width: none; }

        .category-card {
          height: 220px;
          min-width: 200px;
          flex-shrink: 0;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.35s cubic-bezier(0.34,1.56,0.64,1);
          overflow: hidden;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          padding: 20px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.12);
          scroll-snap-align: start;
          animation: fadeInUp 0.5s ease both;
        }
        .category-card:hover {
          transform: translateY(-10px) scale(1.04);
          box-shadow: 0 20px 40px rgba(0,0,0,0.22);
        }
        .category-image {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 70%;
          object-fit: cover;
          opacity: 0.85;
          z-index: 1;
          transition: all 0.4s ease;
        }
        .category-card:hover .category-image {
          opacity: 1;
          transform: scale(1.08);
        }
        .category-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.55), transparent 60%);
          z-index: 2;
        }
        .category-name {
          position: relative;
          z-index: 3;
          color: white;
          font-size: 17px;
          font-weight: 700;
          text-align: center;
          text-shadow: 0 2px 8px rgba(0,0,0,0.4);
          letter-spacing: 0.3px;
        }

        /* ── BRANDS ── */
        .brands-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          justify-content: center;
          align-items: center;
        }
        .brand-logo-card {
          background: #fff;
          border: 2px solid #e8f4fb;
          border-radius: 14px;
          padding: 18px 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-width: 140px;
          min-height: 90px;
          cursor: pointer;
          transition: all 0.35s cubic-bezier(0.34,1.56,0.64,1);
          box-shadow: 0 3px 12px rgba(31,58,135,0.07);
          animation: fadeInUp 0.5s ease both;
          position: relative;
          overflow: hidden;
        }
        .brand-logo-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(31,58,135,0.04), rgba(11,160,205,0.04));
          opacity: 0;
          transition: opacity 0.3s;
        }
        .brand-logo-card:hover {
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0 16px 36px rgba(11,160,205,0.22);
          border-color: #0ba0cd;
          animation: brandFloat 2s ease infinite;
        }
        .brand-logo-card:hover::before { opacity: 1; }
        .brand-logo-img {
          max-width: 100px;
          max-height: 48px;
          object-fit: contain;
          filter: grayscale(30%);
          transition: filter 0.3s;
        }
        .brand-logo-card:hover .brand-logo-img { filter: grayscale(0%); }
        .brand-name-text {
          font-size: 13px;
          font-weight: 700;
          color: #1f3a87;
          margin-top: 8px;
          letter-spacing: 0.5px;
        }
        .brand-logo-fallback {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 6px;
          letter-spacing: 1px;
        }

        /* ── LIGHTNING DEALS ── */
        .lightning-deals {
          background: linear-gradient(135deg, #e6f4ff, #d9e9f7);
          padding: 40px;
          border-radius: 16px;
          border: 2px solid #0ba0cd;
          box-shadow: 0 8px 24px rgba(11,160,205,0.12);
        }

        .deal-card {
          background: white;
          border-radius: 12px;
          overflow: visible;
          border: 2px solid #e0f0f7;
          transition: all 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 12px rgba(11,160,205,0.08);
          animation: fadeInUp 0.5s ease both;
          position: relative;
        }
        .deal-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 40px rgba(11,160,205,0.2);
          border-color: #0ba0cd;
        }
        .deal-image { width: 100%; aspect-ratio: 1; object-fit: cover; background: #f5f5f5; border-radius: 10px 10px 0 0; overflow: hidden; }
        .deal-content { padding: 16px; flex: 1; display: flex; flex-direction: column; }
        .deal-price { font-size: 24px; font-weight: 700; color: #1f3a87; margin: 8px 0; }
        .deal-old-price { font-size: 14px; color: #999; text-decoration: line-through; margin-right: 8px; }
        .deal-discount-badge {
          position: absolute;
          top: 12px;
          right: 12px;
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
          z-index: 10;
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
        .deal-name { font-size: 14px; color: #333; font-weight: 600; margin-bottom: 8px; }
        .deal-rating { font-size: 12px; color: #666; margin: auto 0 12px 0; }
        .deal-btn {
          background: linear-gradient(90deg, #1f3a87, #0ba0cd);
          color: white; border: none;
          padding: 11px 18px; border-radius: 8px;
          cursor: pointer; font-weight: 600; font-size: 13px;
          transition: all 0.3s ease;
          letter-spacing: 0.5px;
          box-shadow: 0 4px 12px rgba(11,160,205,0.2);
        }
        .deal-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(11,160,205,0.3); }

        /* ── PROMO BANNER ── */
        .promo-banner {
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 50%, #1f3a87 100%);
          background-size: 200% auto;
          border-radius: 20px;
          padding: 48px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 24px;
          position: relative;
          overflow: hidden;
          animation: bannerPulse 4s ease infinite;
          box-shadow: 0 12px 40px rgba(31,58,135,0.3);
        }
        .promo-banner::before {
          content: '';
          position: absolute;
          top: -60px; right: -60px;
          width: 240px; height: 240px;
          border-radius: 50%;
          background: rgba(255,255,255,0.08);
        }
        .promo-banner::after {
          content: '';
          position: absolute;
          bottom: -80px; left: -40px;
          width: 300px; height: 300px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
        }
        .promo-text-block { position: relative; z-index: 2; }

        .home-hero-banner img {
          width: 100%;
          height: auto;
          transition: transform 0.35s ease, filter 0.35s ease;
          border-radius: 16px;
          max-height: 420px;
          object-fit: cover;
        }
        .home-hero-banner:hover img {
          transform: scale(1.02);
          filter: saturate(1.05);
        }
        .promo-badge {
          display: inline-block;
          background: rgba(255,255,255,0.2);
          border: 1px solid rgba(255,255,255,0.4);
          color: #fff;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .promo-title {
          font-size: 38px;
          font-weight: 800;
          color: #fff;
          line-height: 1.2;
          margin-bottom: 10px;
          text-shadow: 0 2px 12px rgba(0,0,0,0.15);
        }
        .promo-subtitle { font-size: 16px; color: rgba(255,255,255,0.85); margin-bottom: 0; }
        .promo-cta-block { position: relative; z-index: 2; display: flex; gap: 14px; flex-wrap: wrap; }
        .promo-btn-primary {
          background: #fff;
          color: #1f3a87;
          border: none;
          padding: 14px 32px;
          border-radius: 50px;
          font-weight: 800;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 6px 20px rgba(0,0,0,0.2);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .promo-btn-primary:hover {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }
        .promo-btn-primary .arrow { animation: arrowBounce 1.2s ease infinite; }
        .promo-btn-secondary {
          background: transparent;
          color: #fff;
          border: 2px solid rgba(255,255,255,0.6);
          padding: 14px 28px;
          border-radius: 50px;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .promo-btn-secondary:hover {
          background: rgba(255,255,255,0.15);
          border-color: #fff;
          transform: translateY(-3px);
        }
        .promo-stats {
          position: relative; z-index: 2;
          display: flex; flex-direction: column; gap: 10px;
        }
        .promo-stat {
          display: flex; align-items: center; gap: 10px;
          background: rgba(255,255,255,0.12);
          border-radius: 10px; padding: 10px 16px;
        }
        .promo-stat-icon { font-size: 22px; }
        .promo-stat-val { font-size: 22px; font-weight: 800; color: #fff; line-height: 1; }
        .promo-stat-lbl { font-size: 11px; color: rgba(255,255,255,0.75); }

        /* ── TOP PRODUCTS ── */
        .product-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e8e8e8;
          transition: all 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
          position: relative;
          animation: fadeInUp 0.5s ease both;
        }
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 32px rgba(31,58,135,0.15);
          border-color: #0ba0cd;
        }
        .product-badge {
          position: absolute; top: 12px; right: 12px;
          background: linear-gradient(135deg, #ff6b6b, #ff5252);
          color: white; padding: 6px 12px; border-radius: 6px;
          font-size: 11px; font-weight: 700; z-index: 2;
        }
        .product-image { width: 100%; aspect-ratio: 1; object-fit: cover; background: #f5f5f5; }
        .product-info { padding: 16px; flex: 1; display: flex; flex-direction: column; }
        .product-name { font-size: 14px; font-weight: 600; color: #333; margin-bottom: 8px; min-height: 32px; }
        .product-rating { font-size: 12px; color: #ffa500; margin-bottom: 8px; }
        .product-price { font-size: 18px; font-weight: 700; color: #1f3a87; margin-bottom: 12px; }
        .product-btn {
          background: linear-gradient(90deg, #1f3a87, #0ba0cd);
          color: white; border: none;
          padding: 10px 16px; border-radius: 8px;
          cursor: pointer; font-weight: 600; font-size: 13px;
          transition: all 0.3s ease;
        }
        .product-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(31,58,135,0.2); }

        /* ── EXCLUSIVE OFFERS ── */
        .exclusive-offers-section {
          background: linear-gradient(135deg, rgba(31,58,135,0.08), rgba(11,160,205,0.08));
          border: 1px solid rgba(31,58,135,0.15);
          padding: 60px 40px;
          border-radius: 16px;
        }
        .offers-content { text-align: center; }
        .offers-subtitle { font-size: 16px; color: #666; margin-bottom: 40px; }
        .offers-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
        .offer-card {
          background: white; border-radius: 12px; padding: 32px 24px;
          text-align: center; border: 2px solid rgba(31,58,135,0.1);
          transition: all 0.3s ease;
        }
        .offer-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 28px rgba(31,58,135,0.15);
          border-color: #0ba0cd;
        }
        .offer-badge {
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          color: white; display: inline-block; padding: 8px 16px;
          border-radius: 24px; font-size: 13px; font-weight: 700; margin-bottom: 16px;
        }
        .offer-title { font-size: 18px; font-weight: 700; color: #1f3a87; margin-bottom: 8px; }
        .offer-desc { font-size: 14px; color: #999; margin-bottom: 20px; }
        .offer-btn {
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          color: white; border: none; padding: 12px 28px;
          border-radius: 8px; font-weight: 700; cursor: pointer;
          transition: all 0.3s ease; font-size: 14px;
        }
        .offer-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(31,58,135,0.3); }

        /* ── FEATURES ── */
        .features-section {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 24px; margin-top: 40px;
        }
        .feature-card { text-align: center; transition: all 0.3s ease; }
        .feature-card:hover .feature-icon {
          transform: translateY(-8px);
          box-shadow: 0 12px 28px rgba(31,58,135,0.3);
        }
        .feature-icon {
          color: white;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          width: 90px; height: 90px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 24px;
          box-shadow: 0 8px 20px rgba(31,58,135,0.2);
          transition: all 0.3s ease;
        }
        .feature-title { font-size: 18px; font-weight: 700; color: #1f3a87; margin-bottom: 8px; }
        .feature-text { font-size: 14px; color: #666; }

        /* ── TESTIMONIALS ── */
        .testimonials-section {
          background: linear-gradient(135deg, #f0f7ff, #e6f4fb);
          border-radius: 20px;
          padding: 60px 40px;
          border: 1px solid rgba(11,160,205,0.15);
        }
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 24px;
        }
        .testimonial-card {
          background: white; border-radius: 16px; padding: 28px;
          border: 2px solid #e0f0f7; transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(11,160,205,0.08);
          position: relative;
        }
        .testimonial-card::before {
          content: '"';
          position: absolute;
          top: 14px; left: 22px;
          font-size: 60px; font-weight: 900;
          color: rgba(11,160,205,0.12);
          line-height: 1;
          font-family: Georgia, serif;
        }
        .testimonial-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 40px rgba(11,160,205,0.2);
          border-color: #0ba0cd;
        }
        .testimonial-rating { color: #ffc107; font-size: 16px; margin-bottom: 12px; letter-spacing: 2px; }
        .testimonial-text { font-size: 14px; color: #555; font-style: italic; margin-bottom: 16px; line-height: 1.7; }
        .testimonial-author { font-weight: 700; color: #1f3a87; font-size: 15px; }
        .testimonial-location { font-size: 12px; color: #999; margin-top: 4px; }
      `}</style>

      {/* ── HERO SLIDER ── */}
      <div className="hero-slider">
        <Slider />
      </div>

      {/* ── SHOP BY CATEGORY ── */}
      <div style={{ marginTop: '45px', marginBottom: '45px', backgroundColor: '#ffffff' }}>
        <CenterWrapper>
          <div className="section-title">🛍️ Shop by Category</div>
          <div className="category-scroll-wrapper">
            <button className="category-arrow left" onClick={() => scrollCategory(-1)} aria-label="Previous">
              <ChevronLeft size={22} />
            </button>
            <div className="category-grid" ref={categoryGridRef}>
              {categories.map((category) => {
                const slug = category.slug || (category.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                return (
                  <Link
                    key={category.id}
                    to={`/categories/${encodeURIComponent(slug)}`}
                    style={{ textDecoration: 'none' }}
                  >
                    <div
                      className="category-card"
                      style={{ background: category.color || 'linear-gradient(135deg, #1f3a87, #0ba0cd)' }}
                    >
                      {category.image_url && (
                        <img src={getImageUrl(category.image_url)} alt={category.name} className="category-image" />
                      )}
                      <span className="category-name">{category.name}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
            <button className="category-arrow right" onClick={() => scrollCategory(1)} aria-label="Next">
              <ChevronRight size={22} />
            </button>
          </div>
        </CenterWrapper>
      </div>

      {/* ── TOP BRANDS with logos ── */}
      <CenterWrapper style={{ marginBottom: '45px', marginTop: '45px' }}>
        <div className="section-title">🏢 Top Brands</div>
        <BrandsSlider brands={(brands || []).map(b => ({ ...b, logo: getImageUrl(b.logo || b.image || '') }))} minItems={6} />
      </CenterWrapper>

      {/* ── LIGHTNING DEALS (8 products, 2 rows) ── */}
      <CenterWrapper style={{ marginBottom: '45px', marginTop: '45px' }}>
        <div className="lightning-deals">
          <div className="section-title">⚡ Lightning Deals</div>
          <div className="row g-3">
            {lightningDeals && lightningDeals.length > 0 ? (
              lightningDeals.map((product, i) => {
                const productLink = product.seo_url || product.slug || product.id;
                const oldPrice = product.old_price || product.compare_price;
                const discount = product.discount_percentage > 0 
                  ? product.discount_percentage 
                  : (oldPrice && product.price ? Math.round(((parseFloat(oldPrice) - parseFloat(product.price)) / parseFloat(oldPrice)) * 100) : 0);
                return (
                <div key={product.id} className="col-12 col-md-3">
                  <Link to={`/product/${productLink}`} style={{ textDecoration: 'none' }}>
                    <div className="deal-card" style={{ animationDelay: `${i * 0.08}s` }}>
                      <img
                        src={getImageUrl(product.image) || 'https://via.placeholder.com/300'}
                        alt={product.name}
                        className="deal-image"
                      />
                      {discount > 0 && (
                        <div className="deal-discount-badge">
                          <div className="discount-percent">{discount}%</div>
                          <div className="discount-label">OFF</div>
                        </div>
                      )}
                      <div className="deal-content">
                        <span className="deal-name">{product.name}</span>
                        <div className="d-flex align-items-center gap-2">
                          {oldPrice && (
                            <span className="deal-old-price">₹{parseFloat(oldPrice).toFixed(2)}</span>
                          )}
                        </div>
                        <div className="deal-price">₹{parseFloat(product.price).toFixed(2)}</div>
                        <div className="deal-rating">
                          {product.rating || 4.5} ★ ({product.reviews_count || 0} reviews)
                        </div>
                        <button
                          className="deal-btn"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            const productLink = product.seo_url || product.slug || product.id;
                            window.location.href = `/product/${productLink}`;
                          }}
                        >
                          🛒 Buy Now
                        </button>
                      </div>
                    </div>
                  </Link>
                </div>
              );
              })
            ) : (
              <div className="col-12">
                <p style={{ textAlign: 'center', color: '#999', padding: '40px 20px' }}>
                  No lightning deals available
                </p>
              </div>
            )}
          </div>
        </div>
      </CenterWrapper>

      {/* ── HOMEPAGE ONE CUSTOM HERO IMAGE (after Lightning Deals) ── */}
      {promoHeroBanner && promoHeroBanner.image && (
        <CenterWrapper style={{ marginBottom: '45px', marginTop: '0' }}>
          <a
            className="home-hero-banner"
            href={promoHeroBanner.button_link || '/'}
            target="_blank"
            rel="noopener noreferrer"
            title={promoHeroBanner.title || 'Promotional Banner'}
            style={{ display: 'block', textDecoration: 'none' }}
          >
            <img
              src={getImageUrl(promoHeroBanner.image)}
              alt={promoHeroBanner.title || 'Promotional Banner'}
              style={{ width: '100%', borderRadius: '16px', objectFit: 'cover', maxHeight: '420px' }}
            />
          </a>
        </CenterWrapper>
      )}

      {/* ── FULL-WIDTH BANNER ABOVE FEATURED PRODUCTS (one image) ── */}
      {featuredSectionBanner && featuredSectionBanner.image ? (
        <CenterWrapper style={{ marginBottom: '35px', marginTop: '15px' }}>
          <a
            className="home-hero-banner"
            href={featuredSectionBanner.button_link || '/'}
            target="_blank"
            rel="noopener noreferrer"
            title={featuredSectionBanner.title || 'Featured Products Banner'}
            style={{ display: 'block', textDecoration: 'none' }}
          >
            <img
              src={getImageUrl(featuredSectionBanner.image)}
              alt={featuredSectionBanner.title || 'Featured Products Banner'}
              style={{ width: '100%', borderRadius: '16px', objectFit: 'cover', maxHeight: '420px' }}
            />
          </a>
        </CenterWrapper>
      ) : (
        <CenterWrapper style={{ marginBottom: '35px', marginTop: '15px' }}>
          <div style={{ width: '100%', borderRadius: '16px', border: '2px dashed #94a3b8', background: '#f8fafc', color: '#334155', textAlign: 'center', padding: '35px 20px' }}>
            <p style={{ margin: '0 0 8px 0', fontSize: '1rem', fontWeight: 600 }}>📢 Featured Products banner not set</p>
            <p style={{ margin: 0, color: '#64748b' }}>Add a “featured” banner in Admin (Frontend Editor → Banners, set type “featured”) to show a full-width image here.</p>
          </div>
        </CenterWrapper>
      )}

      {/* ── FEATURED PRODUCTS (8 products, 2 rows) ── */}
      <CenterWrapper style={{ marginBottom: '45px', marginTop: '0' }}>
        <div className="section-title">⭐ Featured Products</div>
        <div className="row g-3">
          {featuredProducts && featuredProducts.length > 0 ? (
            featuredProducts.map((product, i) => (
              <div key={product.id} className="col-12 col-md-3">
                  <Link to={`/product/${product.seo_url || product.slug || product.id}`} style={{ textDecoration: 'none' }}>
                  <div className="product-card" style={{ animationDelay: `${i * 0.08}s` }}>
                    <span className="product-badge">Featured</span>
                    <img
                      src={getImageUrl(product.image) || 'https://via.placeholder.com/300'}
                      alt={product.name}
                      className="product-image"
                    />
                    <div className="product-info">
                      <span className="product-name">{product.name}</span>
                      <div className="d-flex align-items-center gap-2" style={{ marginBottom: '8px' }}>
                        {(product.old_price || product.compare_price) && (
                          <span className="deal-old-price">₹{parseFloat(product.old_price || product.compare_price).toFixed(2)}</span>
                        )}
                        {product.discount_percentage > 0 && (
                          <span className="deal-discount">{product.discount_percentage}% OFF</span>
                        )}
                      </div>
                      <div className="product-rating">{product.rating || 4.5} ★</div>
                      <div className="product-price">₹{parseFloat(product.price).toFixed(2)}</div>
                      <button
                        className="product-btn"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onAddToCart(product);
                        }}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            ))
          ) : (
            <div className="col-12">
              <p style={{ textAlign: 'center', color: '#999', padding: '40px 20px' }}>
                No featured products available
              </p>
            </div>
          )}
        </div>
      </CenterWrapper>

      {/* ── EXCLUSIVE OFFERS ── */}
      <CenterWrapper style={{ marginBottom: '45px', marginTop: '45px' }}>
        <div className="exclusive-offers-section">
          <div className="offers-content">
            <div className="section-title">🎉 Exclusive Offers Just For You</div>
            <p className="offers-subtitle">Limited time deals on premium electronics and accessories</p>
            <div className="offers-grid">
              <div className="offer-card">
                <div className="offer-badge">30% OFF</div>
                <div className="offer-title">Smart Lighting</div>
                <p className="offer-desc">Energy-efficient bulbs</p>
                <button className="offer-btn">Shop Now</button>
              </div>
              <div className="offer-card">
                <div className="offer-badge">25% OFF</div>
                <div className="offer-title">Power Solutions</div>
                <p className="offer-desc">Extension boards & strips</p>
                <button className="offer-btn">Shop Now</button>
              </div>
              <div className="offer-card">
                <div className="offer-badge">20% OFF</div>
                <div className="offer-title">Premium Wiring</div>
                <p className="offer-desc">High-quality cables</p>
                <button className="offer-btn">Shop Now</button>
              </div>
            </div>
          </div>
        </div>
      </CenterWrapper>

      {/* ── FEATURES ── */}
      <CenterWrapper style={{ marginBottom: '40px', marginTop: '60px' }}>
        <div className="features-section">
          <div className="feature-card">
            <div className="feature-icon"><Truck size={40} strokeWidth={1.5} /></div>
            <h3 className="feature-title">Fast Delivery</h3>
            <p className="feature-text">Quick and reliable shipping to your doorstep</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><CreditCard size={40} strokeWidth={1.5} /></div>
            <h3 className="feature-title">Secure Payment</h3>
            <p className="feature-text">Safe and encrypted payment options</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><RotateCcw size={40} strokeWidth={1.5} /></div>
            <h3 className="feature-title">Easy Returns</h3>
            <p className="feature-text">Hassle-free returns within 30 days</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Headphones size={40} strokeWidth={1.5} /></div>
            <h3 className="feature-title">24/7 Support</h3>
            <p className="feature-text">Expert customer support available anytime</p>
          </div>
        </div>
      </CenterWrapper>

      {/* ── CUSTOMER TESTIMONIALS (footer ke upar) ── */}
      <CenterWrapper style={{ marginBottom: '60px', marginTop: '60px' }}>
        <div className="testimonials-section">
          <div className="section-title">💬 Customer Testimonials</div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-rating">
                  {'★'.repeat(Math.floor(testimonial.rating))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">{testimonial.name}</div>
                <div className="testimonial-location">📍 {testimonial.location}</div>
              </div>
            ))}
          </div>
        </div>
      </CenterWrapper>
    </div>
  );
};

export default Home;