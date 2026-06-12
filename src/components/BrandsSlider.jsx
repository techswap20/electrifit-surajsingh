import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const BrandsSlider = ({ brands: incomingBrands = [], minItems = 6 }) => {
  const visibleItems = 6;
  const [activeIndex, setActiveIndex] = useState(0);
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    if (incomingBrands && incomingBrands.length > 0) {
      const unique = Array.from(new Map(incomingBrands.map(b => [b.id, b])).values());
      let prepared = unique.map(b => ({ ...b, logo: b.logo || b.image || '', name: b.name || 'Brand' }));
      if (prepared.length < minItems) {
        const times = Math.ceil(minItems / prepared.length);
        prepared = Array.from({ length: times }).flatMap(() => prepared);
      }
      prepared = prepared.slice(0, Math.max(minItems, prepared.length));
      setBrands(prepared);
      return;
    }

    const saved = JSON.parse(localStorage.getItem('brands') || 'null');
    if (saved && Array.isArray(saved) && saved.length > 0) {
      const unique = Array.from(new Map(saved.map(b => [b.name, b])).values());
      setBrands(unique);
    } else {
      setBrands([
        { id: 1, name: 'Havells', logo: 'https://via.placeholder.com/300x120?text=Havells' },
        { id: 2, name: 'Philips', logo: 'https://via.placeholder.com/300x120?text=Philips' },
        { id: 3, name: 'Bajaj', logo: 'https://via.placeholder.com/300x120?text=Bajaj' },
      ]);
    }
  }, [incomingBrands, minItems]);

  // No autoplay; only arrow-controlled carousel
  useEffect(() => {
    if (!brands || brands.length === 0) return;
    if (activeIndex < 0) setActiveIndex(0);
    if (activeIndex > brands.length - visibleItems) setActiveIndex(Math.max(0, brands.length - visibleItems));
  }, [activeIndex, brands]);

  const prev = () => {
    setActiveIndex((prevIndex) => Math.max(0, prevIndex - 1));
  };

  const next = () => {
    setActiveIndex((prevIndex) => Math.min(brands.length - visibleItems, prevIndex + 1));
  };

  return (
    <div style={{ width: '100%', overflow: 'hidden', position: 'relative' }}>
      <style>{`
        .track-container { overflow: hidden; width: 100%; }
        .track { display: flex; transition: transform 0.3s ease; }
        .brand-card { flex: 0 0 calc(100% / 6); max-width: calc(100% / 6); padding: 8px; box-sizing: border-box; }
        .brand-inner {
          position: relative;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          overflow: hidden;
          min-height: 140px;
          background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          cursor: pointer;
        }
        .brand-inner:hover {
          transform: translateY(-6px) scale(1.03);
          box-shadow: 0 12px 24px rgba(31,58,135,0.22);
          border-color: #0ba0cd;
        }
        .brand-inner img {
          width: auto;
          height: 80px;
          max-width: 85%;
          object-fit: contain;
        }
        .brand-name {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(31,58,135,0.75);
          color: #fff;
          font-size: 0.8rem;
          font-weight: 700;
          text-align: center;
          padding: 6px 5px;
          letter-spacing: 0.3px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .brand-empty { width: 100%; text-align: center; color: #475569; font-size: 1rem; }
        .arrow, .category-arrow {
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
        .arrow:hover, .category-arrow:hover {
          transform: translateY(-50%) scale(1.12);
          box-shadow: 0 8px 24px rgba(11,160,205,0.4);
        }
        .arrow-left, .category-arrow.left {
          left: 8px;
        }
        .arrow-right, .category-arrow.right {
          right: 8px;
        }
      `}</style>

      <button className="arrow arrow-left" onClick={prev} disabled={activeIndex === 0}>
        ‹
      </button>

      <button className="arrow arrow-right" onClick={next} disabled={activeIndex >= brands.length - visibleItems}>
        ›
      </button>

      <div className="track-container">
        <div
          className="track"
          style={{ transform: `translateX(-${(activeIndex * 100) / visibleItems}%)` }}
        >
          {brands.map((item, index) => {
            const brandSlug = item.slug || (item.name ? item.name.toLowerCase().replace(/\s+/g, '-') : '');
            return (
              <div key={`${item.id}-${index}`} className="brand-card">
                <Link 
                  to={`/brands/${brandSlug}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div className="brand-inner">
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt={item.name}
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/160x90?text=No+Logo'; }}
                      />
                    ) : (
                      <div className="brand-empty">{item.name}</div>
                    )}
                    <div className="brand-name">{item.name}</div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BrandsSlider;