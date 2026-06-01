import React, { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import { getImageUrl } from '../../utils/imageHelper'
import { API_URL } from '../../config/api'

const SearchResults = ({ query, onAddToCart = () => {} }) => {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Get query from URL params or props
  const searchQuery = searchParams.get('q') || query || ''

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const res = await fetch(`${API_URL}/products.php?limit=1000`)
        const json = await res.json()
        
        if (json.success) {
          setProducts(json.data || [])
        } else {
          setProducts([])
        }
      } catch (err) {
        console.error('Failed to fetch products:', err)
        setError(err.message)
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Filter products based on search query
  const filteredResults = products.filter(item =>
    (item.name && item.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (item.sku && item.sku.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (item.category_name && item.category_name.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div style={{ minHeight: '80vh', backgroundColor: 'var(--muted-bg)', padding: '40px 0' }}>
      <style>{`
        .product-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s ease;
          border: 1px solid #e5e7eb;
        }
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px rgba(31,58,135,0.15);
        }
        .product-image {
          width: 100%;
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 80px;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
        }
        .product-info {
          padding: 20px;
        }
        .product-name {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin-bottom: 10px;
        }
        .product-category {
          font-size: 12px;
          color: var(--primary);
          font-weight: 500;
          margin-bottom: 10px;
        }
        .product-price {
          font-size: 20px;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 15px;
        }
        .btn-add {
          width: 100%;
          padding: 10px;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          color: white;
          border: none;
          border-radius: 8px;
          cursor: 'pointer';
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-add:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(31,58,135,0.2);
        }
      `}</style>

      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ color: 'var(--primary)', marginBottom: '10px', fontSize: '36px', fontWeight: '700' }}>
            Search Results
          </h1>
          <p style={{ color: '#666', fontSize: '16px' }}>
            {loading ? 'Loading...' : filteredResults.length > 0 
              ? `Found ${filteredResults.length} results for "${searchQuery}"`
              : `No results found for "${searchQuery}". Try different keywords.`
            }
          </p>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: '#666', fontSize: '16px' }}>Loading results...</p>
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#ef4444' }}>
            <p>Error loading results: {error}</p>
          </div>
        ) : filteredResults.length > 0 ? (
          <div className="row g-4">
            {filteredResults.map((product) => (
              <div key={product.id} className="col-md-6 col-lg-4">
                <Link to={`/product/${product.seo_url || product.slug || product.id}`} style={{ textDecoration: 'none' }}>
                  <div className="product-card">
                    <div className="product-image">
                      {product.image ? (
                        <img 
                          src={getImageUrl(product.image)} 
                          alt={product.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          onError={(e) => {
                            e.target.style.display = 'none'
                            e.target.parentElement.innerHTML = '📦'
                          }}
                        />
                      ) : (
                        <span style={{ fontSize: '60px' }}>📦</span>
                      )}
                    </div>
                    <div className="product-info">
                      <div className="product-category">{product.category_name || 'Category'}</div>
                      <div className="product-name">{product.name}</div>
                      <div className="product-price">₹{parseFloat(product.price).toFixed(2)}</div>
                      <button 
                        className="btn-add"
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          onAddToCart(product)
                        }}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            backgroundColor: 'white',
            borderRadius: '12px'
          }}>
            <div style={{ fontSize: '80px', marginBottom: '20px' }}>🔍</div>
            <h3 style={{ color: '#333', marginBottom: '10px' }}>No Results Found</h3>
            <p style={{ color: '#666', marginBottom: '30px' }}>
              We couldn't find any products matching your search.
            </p>
            <Link to="/shop" style={{
              display: 'inline-block',
              padding: '12px 30px',
              backgroundColor: 'var(--primary)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              transition: 'all 0.3s ease'
            }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)'
                e.target.style.boxShadow = '0 8px 20px rgba(31,58,135,0.2)'
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = 'none'
              }}
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchResults
