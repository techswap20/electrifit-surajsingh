import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getImageUrl } from '../../utils/imageHelper';
import { API_URL } from '../../config/api';

const Categories = ({ onAddToCart }) => {
  const { slug } = useParams(); // ← This was missing!
  const [categories, setCategories] = useState([]);
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (slug) {
      // /categories/:slug → Show products for this specific category
      fetchCategoryProducts(slug);
    } else {
      // /categories → Show all categories
      fetchCategories();
    }
  }, [slug]);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/categories.php?subcategories=true`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (data.success && data.data) setCategories(data.data);
    } catch (error) {
      console.error('❌ Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const slugify = (str) => {
    if (!str) return '';
    return str.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  };

  const fetchCategoryProducts = async (categorySlug) => {
    setLoading(true);
    try {
      // Fetch category information
      const catRes = await fetch(`${API_URL}/categories.php`);
      const catData = await catRes.json();
      if (catData.success && catData.data) {
        const found = catData.data.find(c => {
          const cSlug = c.slug || slugify(c.name);
          return cSlug === categorySlug || String(c.id) === String(categorySlug);
        });
        const selectedCategory = found ? {
          ...found,
          slug: found.slug || slugify(found.name)
        } : { name: categorySlug, slug: categorySlug };
        setCurrentCategory(selectedCategory);

        if (found) {
          categorySlug = selectedCategory.slug;
        }
      }

      // Fetch products for this category
      const prodRes = await fetch(`${API_URL}/products.php?category=${encodeURIComponent(categorySlug)}&limit=100`);
      if (!prodRes.ok) throw new Error(`HTTP ${prodRes.status}`);
      const prodData = await prodRes.json();
      if (prodData.success && prodData.data) {
        setCategoryProducts(prodData.data);
      } else {
        setCategoryProducts([]);
      }
    } catch (error) {
      console.error('❌ Error fetching category products:', error);
      setCategoryProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubcategoryClick = (categorySlug, subcategorySlug) => {
    navigate(`/shop?category=${categorySlug}&subcategory=${subcategorySlug}`);
  };

  const handleCategoryClick = (categorySlug) => {
    navigate(`/categories/${categorySlug}`);
  };

  // ─────────────────────────────────────────
  // LOADING
  // ─────────────────────────────────────────
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex',
        justifyContent: 'center', alignItems: 'center', background: '#f8fafc'
      }}>
        <div style={{
          width: '50px', height: '50px',
          border: '4px solid #e2e8f0', borderTop: '4px solid #0ba0cd',
          borderRadius: '50%', animation: 'spin 1s linear infinite'
        }}>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────
  // CATEGORY PRODUCTS VIEW (/categories/:slug)
  // ─────────────────────────────────────────
  if (slug) {
    return (
      <div style={{ background: '#f8fafc', minHeight: '100vh', padding: '2rem 1rem' }}>
        <style>{`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(24px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .prod-card {
            background: white;
            border-radius: 14px;
            overflow: hidden;
            border: 1.5px solid #e2e8f0;
            transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
            display: flex;
            flex-direction: column;
            height: 100%;
            box-shadow: 0 3px 12px rgba(31,58,135,0.07);
            animation: fadeInUp 0.4s ease both;
            cursor: pointer;
          }
          .prod-card:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 16px 36px rgba(11,160,205,0.18);
            border-color: #0ba0cd;
          }
          .prod-img {
            width: 100%; aspect-ratio: 1;
            object-fit: cover; background: #f0f4f8;
          }
          .prod-info { padding: 14px; flex: 1; display: flex; flex-direction: column; }
          .prod-name {
            font-size: 14px; font-weight: 700;
            color: #0f172a; margin-bottom: 6px;
            display: -webkit-box; -webkit-line-clamp: 2;
            -webkit-box-orient: vertical; overflow: hidden;
          }
          .prod-price {
            font-size: 20px; font-weight: 800;
            color: #1f3a87; margin-bottom: 4px;
          }
          .prod-old-price {
            font-size: 13px; color: #94a3b8;
            text-decoration: line-through; margin-right: 8px;
          }
          .prod-disc {
            display: inline-block;
            background: linear-gradient(135deg, #ff6b6b, #ff5252);
            color: white; padding: 3px 8px; border-radius: 5px;
            font-size: 11px; font-weight: 700;
          }
          .prod-rating { font-size: 12px; color: #f59e0b; margin-bottom: 10px; }
          .prod-btn {
            margin-top: auto;
            background: linear-gradient(90deg, #1f3a87, #0ba0cd);
            color: white; border: none;
            padding: 10px; border-radius: 8px;
            font-weight: 700; font-size: 13px;
            cursor: pointer; transition: all 0.3s;
            width: 100%;
          }
          .prod-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 18px rgba(11,160,205,0.3);
          }
          .back-btn {
            display: inline-flex; align-items: center; gap: 8px;
            background: white; border: 2px solid #e2e8f0;
            color: #1f3a87; padding: 10px 20px; border-radius: 10px;
            font-weight: 700; font-size: 14px; cursor: pointer;
            transition: all 0.3s; margin-bottom: 28px;
          }
          .back-btn:hover {
            border-color: #0ba0cd; color: #0ba0cd;
            transform: translateX(-4px);
            box-shadow: 0 4px 12px rgba(11,160,205,0.15);
          }
        `}</style>

        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

          {/* Back button */}
          <button className="back-btn" onClick={() => navigate('/categories')}>
            ← All Categories
          </button>

          {/* Category Header */}
          <div style={{
            background: 'linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)',
            borderRadius: '16px', padding: '40px 36px',
            marginBottom: '36px', position: 'relative', overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute', top: -60, right: -60,
              width: 220, height: 220, borderRadius: '50%',
              background: 'rgba(255,255,255,0.07)'
            }} />
            <div style={{
              position: 'absolute', bottom: -80, left: 40,
              width: 280, height: 280, borderRadius: '50%',
              background: 'rgba(255,255,255,0.04)'
            }} />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div style={{
                display: 'inline-block',
                background: 'rgba(255,255,255,0.18)',
                border: '1px solid rgba(255,255,255,0.35)',
                color: '#fff', padding: '5px 14px', borderRadius: '20px',
                fontSize: '12px', fontWeight: '700', letterSpacing: '1px',
                marginBottom: '12px', textTransform: 'uppercase'
              }}>
                Category
              </div>
              <h1 style={{
                fontSize: '2.6rem', fontWeight: '800', color: '#fff',
                marginBottom: '8px', lineHeight: 1.2
              }}>
                {currentCategory?.name || slug}
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '16px', marginBottom: 0 }}>
                {categoryProducts.length} product{categoryProducts.length !== 1 ? 's' : ''} found
              </p>
            </div>
          </div>

          {/* Products Grid */}
          {categoryProducts.length === 0 ? (
            <div style={{
              textAlign: 'center', padding: '80px 20px',
              background: 'white', borderRadius: '16px',
              border: '1.5px solid #e2e8f0'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '16px' }}>📦</div>
              <h3 style={{ color: '#1f3a87', fontWeight: '700', marginBottom: '8px' }}>
                No Products Found
              </h3>
              <p style={{ color: '#64748b', marginBottom: '24px' }}>
                This category doesn't have any products yet.
              </p>
              <button
                onClick={() => navigate('/categories')}
                style={{
                  background: 'linear-gradient(135deg, #1f3a87, #0ba0cd)',
                  color: '#fff', border: 'none', padding: '12px 28px',
                  borderRadius: '10px', fontWeight: '700', cursor: 'pointer', fontSize: '15px'
                }}
              >
                ← Back to Categories
              </button>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: '20px'
            }}>
              {categoryProducts.map((product, i) => (
                <div
                  key={product.id}
                  className="prod-card"
                  style={{ animationDelay: `${i * 0.06}s` }}
                  onClick={() => navigate(`/product/${product.seo_url || product.slug || product.id}`)}
                >
                  {/* Discount badge */}
                  {product.discount_percentage > 0 && (
                    <div style={{
                      position: 'absolute', top: 10, right: 10,
                      background: 'linear-gradient(135deg,#ff6b6b,#ff5252)',
                      color: '#fff', padding: '4px 10px', borderRadius: '6px',
                      fontSize: '11px', fontWeight: '800', zIndex: 2
                    }}>
                      {product.discount_percentage}% OFF
                    </div>
                  )}
                  {product.is_bestseller == 1 && (
                    <div style={{
                      position: 'absolute', top: 10, left: 10,
                      background: 'linear-gradient(135deg,#f59e0b,#d97706)',
                      color: '#fff', padding: '4px 10px', borderRadius: '6px',
                      fontSize: '11px', fontWeight: '800', zIndex: 2
                    }}>
                      ⭐ Best Seller
                    </div>
                  )}

                  <img
                    src={getImageUrl(product.image) || 'https://via.placeholder.com/300'}
                    alt={product.name}
                    className="prod-img"
                    onError={e => e.target.src = 'https://via.placeholder.com/300?text=No+Image'}
                  />

                  <div className="prod-info">
                    <div className="prod-name">{product.name}</div>

                    {product.rating > 0 && (
                      <div className="prod-rating">
                        {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))} ({product.rating})
                      </div>
                    )}

                    <div style={{ marginBottom: '10px' }}>
                      {product.old_price && (
                        <span className="prod-old-price">₹{product.old_price}</span>
                      )}
                      <span className="prod-price">₹{product.price}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        className="prod-btn"
                        onClick={e => {
                          e.stopPropagation();
                          navigate(`/product/${product.seo_url || product.slug || product.id}`);
                        }}
                        style={{ flex: 1 }}
                      >
                        View Details
                      </button>
                      {onAddToCart && (
                        <button
                          className="prod-btn"
                          onClick={e => {
                            e.stopPropagation();
                            onAddToCart(product);
                          }}
                          style={{
                            flex: 1,
                            background: 'linear-gradient(90deg, #059669, #10b981)'
                          }}
                        >
                          🛒 Cart
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────
  // ALL CATEGORIES VIEW (/categories)
  // ─────────────────────────────────────────
  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: '3rem', fontWeight: '800', color: '#0f172a',
            marginBottom: '0.75rem',
            background: 'linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>
            Product Categories
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#64748b', marginBottom: 0 }}>
            Browse our complete collection of electrical products by category
          </p>
        </div>

        {/* Categories Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px', marginBottom: '4rem'
        }}>
          {categories.map((category) => (
            <div
              key={category.id}
              style={{
                background: 'white', borderRadius: '12px', overflow: 'hidden',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)', transition: 'all 0.3s ease',
                border: '1px solid #e2e8f0', cursor: 'pointer'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(31,58,135,0.15)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
              }}
            >
              {/* Image */}
              <div style={{
                position: 'relative', width: '100%', height: '240px',
                background: 'linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
              }}>
                {(category.image_url || category.image) ? (
                  <img
                    src={getImageUrl(category.image_url || category.image)}
                    alt={category.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                    onError={e => e.target.style.display = 'none'}
                  />
                ) : (
                  <div style={{ fontSize: '4rem', color: 'rgba(255,255,255,0.3)' }}>📦</div>
                )}
                <div style={{
                  position: 'absolute', top: '12px', right: '12px',
                  background: '#0ba0cd', color: 'white',
                  padding: '0.4rem 0.8rem', borderRadius: '6px',
                  fontSize: '0.85rem', fontWeight: '700'
                }}>
                  {category.product_count} Products
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '20px' }}>
                <h3 style={{
                  fontSize: '1.35rem', fontWeight: '700', color: '#0f172a',
                  marginBottom: '12px', lineHeight: '1.3'
                }}>
                  {category.name}
                </h3>

                {/* Subcategories */}
                {category.subcategories && category.subcategories.length > 0 && (
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {category.subcategories.slice(0, 4).map((sub) => (
                        <div
                          key={sub.id}
                          onClick={e => { e.stopPropagation(); handleSubcategoryClick(category.slug, sub.slug); }}
                          style={{
                            background: '#f0f4f8', color: '#1f3a87',
                            padding: '6px 12px', borderRadius: '20px',
                            fontSize: '0.8rem', fontWeight: '600', cursor: 'pointer',
                            transition: 'all 0.2s ease', border: '1px solid #e2e8f0'
                          }}
                          onMouseEnter={e => {
                            e.currentTarget.style.background = '#1f3a87';
                            e.currentTarget.style.color = 'white';
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.background = '#f0f4f8';
                            e.currentTarget.style.color = '#1f3a87';
                          }}
                        >
                          {sub.name}
                        </div>
                      ))}
                      {category.subcategories.length > 4 && (
                        <div style={{
                          background: 'rgba(11,160,205,0.1)', color: '#0ba0cd',
                          padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600'
                        }}>
                          +{category.subcategories.length - 4} more
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Shop Button — ab navigate karta hai /categories/:slug pe */}
                <button
                  onClick={() => handleCategoryClick(category.slug)}
                  style={{
                    width: '100%', padding: '10px 16px',
                    background: 'linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)',
                    color: 'white', border: 'none', borderRadius: '8px',
                    fontWeight: '700', cursor: 'pointer', transition: 'all 0.3s ease', fontSize: '0.95rem'
                  }}
                  onMouseEnter={e => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 20px rgba(31,58,135,0.3)';
                  }}
                  onMouseLeave={e => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Shop {category.name} →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div style={{
          background: 'white', borderRadius: '12px', padding: '3rem 2rem',
          marginBottom: '2rem', boxShadow: '0 4px 15px rgba(0,0,0,0.08)'
        }}>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem', textAlign: 'center'
          }}>
            {[
              { val: categories.length, lbl: 'Categories' },
              { val: categories.reduce((s, c) => s + (c.subcategories?.length || 0), 0), lbl: 'Subcategories' },
              { val: categories.reduce((s, c) => s + parseInt(c.product_count || 0), 0), lbl: 'Total Products' },
            ].map((stat, i) => (
              <div key={i}>
                <div style={{
                  fontSize: '2.5rem', fontWeight: '800',
                  background: 'linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text', marginBottom: '0.5rem'
                }}>
                  {stat.val}
                </div>
                <div style={{ color: '#64748b', fontWeight: '600' }}>{stat.lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{
          background: 'linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)',
          borderRadius: '12px', padding: '3rem 2rem', textAlign: 'center', color: 'white'
        }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1rem' }}>
            Looking for Bulk Orders?
          </h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.9 }}>
            Get special pricing for contractors, builders, and bulk purchases
          </p>
          <button
            onClick={() => navigate('/contactus')}
            style={{
              padding: '12px 32px', background: 'white', color: '#1f3a87',
              border: 'none', borderRadius: '8px', fontWeight: '700',
              cursor: 'pointer', transition: 'all 0.3s ease', fontSize: '1rem'
            }}
            onMouseEnter={e => { e.target.style.transform = 'scale(1.05)'; }}
            onMouseLeave={e => { e.target.style.transform = 'scale(1)'; }}
          >
            Contact for Wholesale
          </button>
        </div>
      </div>
    </div>
  );
};

export default Categories;