// CartModal.jsx
import React, { useState } from 'react';
import { X, Trash2, Plus, Minus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CartModal = ({ onClose, items = [], onRemoveItem, onUpdateQuantity }) => {
  const navigate = useNavigate();

  // Safe parsing for price and quantity
  const subtotal = items.reduce((sum, item) => {
    const price = parseFloat(item.price) || 0;
    const quantity = parseInt(item.quantity) || 1;
    return sum + (price * quantity);
  }, 0);

  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (items.length === 0) {
      alert('⚠️ Your cart is empty!');
      return;
    }

    // ✅ Removed login check - checkout directly now
    // Login check ab Checkout page pe hoga

    // Save cart to localStorage for checkout page
    localStorage.setItem('cart', JSON.stringify(items));
    onClose();
    navigate('/checkout');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.5)',
        zIndex: 9999,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'white',
          width: '100%',
          maxWidth: '420px',
          height: '100%',
          overflowY: 'auto',
          animation: 'slideIn 0.3s ease-out',
          boxShadow: '-8px 0 25px rgba(0,0,0,0.2)',
        }}
        onClick={e => e.stopPropagation()}
      >
        <style>{`
          @keyframes slideIn {
            from { transform: translateX(100%); }
            to   { transform: translateX(0); }
          }
          .qty-btn {
            width: 34px; height: 34px;
            background: #f1f3f5; border: none;
            border-radius: 6px; font-size: 1.1rem;
            cursor: pointer; transition: 0.15s;
          }
          .qty-btn:hover { background: #e2e6ea; }
          .qty-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        `}</style>

        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          color: 'white',
          padding: '1.2rem 1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          zIndex: 5,
        }}>
          <h5 style={{ margin: 0, fontWeight: 600 }}>🛒 Your Cart ({items.length})</h5>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <X size={26} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '1.25rem' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <div style={{ fontSize: '3.5rem', marginBottom: '1.5rem', opacity: 0.3 }}>📦</div>
              <h4 style={{ margin: '0 0 0.75rem', color: '#1f3a87', fontWeight: '700' }}>Your Cart is Empty</h4>
              <p style={{ color: '#666', fontSize: '0.95rem', marginBottom: '2rem' }}>
                Browse our collection of quality electrical products
              </p>
              <button
                onClick={() => {
                  onClose();
                  navigate('/shop');
                }}
                style={{
                  padding: '0.85rem 1.5rem',
                  background: 'linear-gradient(135deg, #1f3a87, #0ba0cd)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(31, 58, 135, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item, i) => {
              const itemPrice = parseFloat(item.price) || 0;
              const itemQty = parseInt(item.quantity) || 1;

              return (
                <div
                  key={item.id || i}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    padding: '1rem 0',
                    borderBottom: '1px solid #eee',
                  }}
                >
                  <img
                    src={item.image || 'https://via.placeholder.com/90'}
                    alt={item.name || 'Product'}
                    style={{
                      width: '90px',
                      height: '90px',
                      objectFit: 'cover',
                      borderRadius: '10px',
                      background: '#f8f9fa',
                    }}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/90?text=No+Image';
                    }}
                  />

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <h6 style={{ margin: '0 0 0.4rem', fontSize: '1.05rem' }}>
                        {item.name || 'Unknown Product'}
                      </h6>
                      <button
                        onClick={() => onRemoveItem(i)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#e74c3c',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center'
                        }}
                        title="Remove item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div style={{ color: '#667eea', fontWeight: 600, marginBottom: '0.6rem' }}>
                      ₹{itemPrice.toFixed(2)}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(i, Math.max(1, itemQty - 1))}
                        disabled={itemQty <= 1}
                        title="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>
                      <span style={{ minWidth: '30px', textAlign: 'center', fontWeight: 600 }}>
                        {itemQty}
                      </span>
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(i, itemQty + 1)}
                        title="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{
            padding: '1.25rem',
            borderTop: '1px solid #e9ecef',
            background: '#f8f9fa',
            position: 'sticky',
            bottom: 0,
          }}>
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <span>Subtotal</span>
                <span style={{ fontWeight: 600 }}>₹{subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                <span>Shipping</span>
                <span style={{ color: shipping === 0 ? '#27ae60' : '#333', fontWeight: 600 }}>
                  {shipping === 0 ? 'FREE 🎉' : `₹${shipping.toFixed(2)}`}
                </span>
              </div>

              {subtotal < 500 && subtotal > 0 && (
                <small style={{ color: '#e67e22', display: 'block', marginTop: '0.5rem' }}>
                  💡 Add ₹{(500 - subtotal).toFixed(2)} more for free shipping!
                </small>
              )}

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.35rem',
                fontWeight: 700,
                marginTop: '1.2rem',
                paddingTop: '1rem',
                borderTop: '1px dashed #ccc',
              }}>
                <span>Total</span>
                <span style={{ color: '#667eea' }}>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '1.05rem',
                fontWeight: 600,
                marginBottom: '0.8rem',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onClick={handleCheckout}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Proceed to Checkout →
            </button>

            <button
              onClick={onClose}
              style={{
                width: '100%',
                padding: '12px',
                background: 'white',
                color: '#667eea',
                border: '2px solid #667eea',
                borderRadius: '10px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#f8f9ff';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'white';
              }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;