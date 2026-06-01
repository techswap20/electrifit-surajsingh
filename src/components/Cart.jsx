import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(cart);
  }, []);

  const updateQuantity = (index, qty) => {
    if (qty < 1) return;
    const updated = [...cartItems];
    updated[index].quantity = qty;
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const removeItem = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const subtotal = cartItems.reduce((t, i) => t + i.price * i.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  return (
    <>
      {/* ================= IMPROVED CSS ================= */}
      <style>{`
        * { box-sizing: border-box; }
        
        .cart-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 40px 20px;
        }
        
        .cart-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .cart-page h1 {
          text-align: center;
          font-size: 2.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 40px;
          letter-spacing: -0.5px;
        }
        
        .cart-content {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 30px;
          align-items: start;
        }
        
        @media (max-width: 768px) {
          .cart-content {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          
          .cart-page h1 {
            font-size: 1.8rem;
            margin-bottom: 30px;
          }
        }
        
        .cart-items {
          background: #fff;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        
        .cart-item {
          display: grid;
          grid-template-columns: 120px 1fr auto auto auto;
          gap: 20px;
          align-items: center;
          padding: 20px 0;
          border-bottom: 1px solid #ecf0f1;
          transition: background 0.3s ease;
        }
        
        .cart-item:last-child {
          border-bottom: none;
        }
        
        .cart-item:hover {
          background: #f8f9fa;
          padding: 20px 15px;
          border-radius: 8px;
          margin: 0 -15px;
          padding-left: 15px;
          padding-right: 15px;
        }
        
        .cart-item img {
          width: 120px;
          height: 120px;
          border-radius: 8px;
          object-fit: cover;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }
        
        .item-details {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        
        .item-details h3 {
          margin: 0 0 8px 0;
          font-size: 1.1rem;
          font-weight: 600;
          color: #2c3e50;
          line-height: 1.4;
        }
        
        .item-details p {
          margin: 0;
          color: #7f8c8d;
          font-size: 0.95rem;
        }
        
        .item-price {
          font-size: 1.4rem !important;
          font-weight: 700 !important;
          color: #0b7cd5 !important;
          margin: 0 !important;
        }
        
        .quantity-control {
          display: flex;
          align-items: center;
          gap: 8px;
          border: 2px solid #ecf0f1;
          border-radius: 6px;
          padding: 4px;
          background: #f8f9fa;
          min-width: 120px;
          justify-content: center;
        }
        
        .quantity-control button {
          width: 36px;
          height: 36px;
          border: none;
          background: #fff;
          color: #2c3e50;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          border-radius: 4px;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .quantity-control button:hover {
          background: #0b7cd5;
          color: #fff;
        }
        
        .quantity-control span {
          min-width: 30px;
          text-align: center;
          font-weight: 600;
          color: #2c3e50;
        }
        
        .btn-remove {
          background: #e74c3c;
          color: #fff;
          border: none;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          white-space: nowrap;
        }
        
        .btn-remove:hover {
          background: #c0392b;
          box-shadow: 0 4px 12px rgba(231, 76, 60, 0.3);
          transform: translateY(-2px);
        }
        
        .order-summary {
          background: #fff;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 20px;
        }
        
        .order-summary h2 {
          font-size: 1.3rem;
          font-weight: 700;
          color: #2c3e50;
          margin: 0 0 20px 0;
          padding-bottom: 15px;
          border-bottom: 2px solid #ecf0f1;
        }
        
        .summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 0;
          font-size: 1rem;
          color: #555;
        }
        
        .summary-row span:last-child {
          font-weight: 600;
          color: #2c3e50;
        }
        
        .summary-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 0;
          margin-top: 15px;
          border-top: 2px solid #ecf0f1;
          border-bottom: 2px solid #ecf0f1;
          font-size: 1.2rem;
          font-weight: 700;
          color: #2c3e50;
        }
        
        .summary-total span:last-child {
          color: #0b7cd5;
          font-size: 1.4rem;
        }
        
        .btn-checkout {
          width: 100%;
          padding: 14px;
          margin-top: 20px;
          margin-bottom: 10px;
          background: linear-gradient(135deg, #0b7cd5 0%, #0066b3 100%);
          color: #fff;
          border: none;
          border-radius: 8px;
          font-weight: 700;
          font-size: 1.05rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(11, 124, 213, 0.3);
        }
        
        .btn-checkout:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(11, 124, 213, 0.4);
        }
        
        .btn-checkout:active {
          transform: translateY(0);
        }
        
        .btn-continue {
          width: 100%;
          padding: 14px;
          background: #fff;
          border: 2px solid #0b7cd5;
          color: #0b7cd5;
          border-radius: 8px;
          font-weight: 700;
          font-size: 1.05rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .btn-continue:hover {
          background: #f0f7ff;
          transform: translateY(-2px);
        }
        
        .empty-cart {
          text-align: center;
          background: #fff;
          padding: 60px 40px;
          border-radius: 12px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }
        
        .empty-cart h2 {
          font-size: 2rem;
          color: #2c3e50;
          margin-bottom: 30px;
        }
        
        .empty-cart p {
          color: #7f8c8d;
          font-size: 1.1rem;
          margin-bottom: 30px;
        }
        
        @media (max-width: 768px) {
          .cart-item {
            grid-template-columns: 100px 1fr;
            gap: 12px;
          }
          
          .cart-item img {
            width: 100px;
            height: 100px;
            grid-column: 1;
            grid-row: 1 / 4;
          }
          
          .item-details {
            grid-column: 2;
            grid-row: 1;
          }
          
          .quantity-control {
            grid-column: 2;
            grid-row: 2;
            width: 100%;
            margin-top: 10px;
          }
          
          .btn-remove {
            grid-column: 2;
            grid-row: 3;
            width: 100%;
            margin-top: 10px;
          }
          
          .order-summary {
            position: static;
          }
          
          .cart-items {
            padding: 20px;
          }
          
          .cart-item:hover {
            margin: 0;
            padding: 20px 0;
          }
        }
      `}</style>

      {/* ================= UI ================= */}
      <div className="cart-page">
        <div className="cart-container">
          <h1>🛒 Shopping Cart</h1>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <h2>Cart is Empty</h2>
              <button className="btn-checkout" onClick={() => navigate('/shop')}>
                Go to Shop
              </button>
            </div>
          ) : (
            <div className="cart-content">
              <div className="cart-items">
                {cartItems.map((item, i) => (
                  <div className="cart-item" key={i}>
                    <img src={item.image} alt={item.name} />
                    <div className="item-details">
                      <h3>{item.name}</h3>
                      <p className="item-price">₹{item.price}</p>
                    </div>

                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(i, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(i, item.quantity + 1)}>+</button>
                    </div>

                    <button className="btn-remove" onClick={() => removeItem(i)}>
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="order-summary">
                <h2>Order Summary</h2>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>

                <button className="btn-checkout" onClick={() => navigate('/checkout')}>
                  Checkout
                </button>
                <button className="btn-continue" onClick={() => navigate('/shop')}>
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
