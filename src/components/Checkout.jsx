import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config/api';

const Checkout = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState('cod');
  const [selectedAddress, setSelectedAddress] = useState(0);
  const [placing, setPlacing] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [showSignup, setShowSignup] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'

  const savedAddresses = [
    {
      type: 'Home',
      name: 'John Doe',
      address: '123, Main Street, Apartment 4B',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      phone: '+91 98765 43210'
    },
    {
      type: 'Office',
      name: 'John Doe',
      address: '456, Business Park, Tower A',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400051',
      phone: '+91 98765 43210'
    }
  ];

  useEffect(() => {
    // Load cart from localStorage first
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length === 0) {
      alert('⚠️ Your cart is empty!');
      navigate('/cart');
      return;
    }
    setCartItems(cart);

    // Check if user is logged in (but don't block - show inline login section)
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true' || localStorage.getItem('userId');
    setIsLoggedIn(isLoggedIn);
  }, [navigate]);

  const handleLoginSuccess = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length === 0) {
      alert('⚠️ Your cart is empty!');
      navigate('/cart');
      return;
    }
    setCartItems(cart);
    setIsLoggedIn(true);
    setShowAuthModal(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/login.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userId', data.user.id);
        localStorage.setItem('userName', data.user.name);
        localStorage.setItem('userEmail', data.user.email);
        setIsLoggedIn(true);
        alert('✅ Login successful!');
      } else {
        alert('❌ ' + (data.message || 'Login failed'));
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('❌ Login failed. Please try again.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoginLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/register.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: signupName,
          email: signupEmail,
          password: signupPassword
        })
      });

      const data = await response.json();

      if (data.success) {
        alert('✅ Account created successfully! Please login.');
        setShowSignup(false);
        setSignupName('');
        setSignupEmail('');
        setSignupPassword('');
      } else {
        alert('❌ ' + (data.message || 'Signup failed'));
      }
    } catch (error) {
      console.error('Signup error:', error);
      alert('❌ Signup failed. Please try again.');
    } finally {
      setLoginLoading(false);
    }
  };

  const subtotal = cartItems.reduce((t, i) => t + i.price * i.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 50;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;

  const placeOrder = async () => {
    if (placing) return;

    if (!isLoggedIn) {
      setShowAuthModal(true);
      setAuthMode('login');
      return;
    }

    setPlacing(true);

    try {
      const addr = savedAddresses[selectedAddress];

      // First check if server is reachable
      console.log('🔍 Testing server connection...');
      // Removed test URL

      try {
        const testResponse = await fetch(testUrl);
        const testData = await testResponse.json();
        console.log('✅ Server is reachable:', testData);
      } catch (testError) {
        console.error('❌ Server NOT reachable!');
        alert('❌ Backend server is not running!\n\nPlease check:\n1. XAMPP/WAMP Apache is running\n2. MySQL is running\n3. Project is in correct folder');
        setPlacing(false);
        return;
      }

      const orderData = {
        user_id: 3,
        total_amount: total,
        payment_method: selectedPayment.toUpperCase(),
        payment_status: selectedPayment === 'cod' ? 'Pending' : 'Paid',
        status: 'Pending',
        shipping_address: addr.address,
        shipping_city: addr.city,
        shipping_state: addr.state,
        shipping_pincode: addr.pincode,
        items: cartItems.map(item => ({
          product_id: item.id || 1,
          quantity: item.quantity,
          price: item.price
        })),
        notes: `Payment: ${selectedPayment.toUpperCase()}, Type: ${addr.type}`
      };

      console.log('📤 Sending order:', orderData);

      const apiUrl = `${API_BASE_URL}/orders.php`;
      console.log('🌐 API URL:', apiUrl);

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
        mode: 'cors'
      });

      console.log('📥 Response Status:', response.status);
      console.log('📥 Response Headers:', Object.fromEntries([...response.headers.entries()]));

      const responseText = await response.text();
      console.log('📄 Raw Response:', responseText);

      if (!responseText || responseText.trim() === '') {
        throw new Error('Empty response from server - Check backend logs');
      }

      let result;
      try {
        result = JSON.parse(responseText);
      } catch (parseError) {
        console.error('❌ JSON Parse Error:', parseError);
        console.error('❌ Response was:', responseText);
        alert('Server returned invalid response:\n\n' + responseText.substring(0, 200));
        setPlacing(false);
        return;
      }

      console.log('✅ Parsed Result:', result);

      if (result.success) {
        // Save to localStorage
        const localOrder = {
          id: result.order_number,
          date: new Date().toISOString(),
          items: cartItems,
          total,
          status: 'Pending'
        };

        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        orders.unshift(localOrder);
        localStorage.setItem('orders', JSON.stringify(orders));
        localStorage.removeItem('cart');

        alert(`🎉 Order placed successfully!\n\nOrder Number: ${result.order_number}\n\nCheck Admin Panel!`);
        navigate('/my-orders');
      } else {
        alert('❌ Error: ' + result.message);
        setPlacing(false);
      }

    } catch (error) {
      console.error('❌ Full Error:', error);
      console.error('❌ Error Name:', error.name);
      console.error('❌ Error Message:', error.message);

      let errorMsg = '❌ Failed to place order!\n\n';

      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        errorMsg += 'Network Error - Server not reachable!\n\n';
        errorMsg += 'Please check:\n';
        errorMsg += '1. XAMPP/WAMP is running\n';
        errorMsg += '2. Apache & MySQL are started\n';
        errorMsg += '3. Project folder is correct\n';
        errorMsg += '4. URL: http://localhost/elecrifit/';
      } else {
        errorMsg += error.message;
      }

      alert(errorMsg);
      setPlacing(false);
    }
  };

  return (
    <>
      <style>{`
        .checkout-page{min-height:100vh;background:#f8f9fa;padding:3rem 1rem}
        .checkout-container{max-width:1200px;margin:auto}
        h1{text-align:center;margin-bottom:2rem;color:#2c3e50}

        .checkout-content{display:grid;grid-template-columns:1fr 400px;gap:2rem}
        @media(max-width:992px){.checkout-content{grid-template-columns:1fr}}

        .checkout-card{
          background:#fff;border-radius:1rem;padding:2rem;
          box-shadow:0 4px 20px rgba(0,0,0,.08);margin-bottom:2rem
        }

        .checkout-card h2{
          font-size:1.4rem;margin-bottom:1rem;
          border-bottom:2px solid #e9ecef;padding-bottom:.5rem
        }

        .saved-address{
          border:2px solid #e9ecef;border-radius:.75rem;
          padding:1.2rem;margin-bottom:1rem;cursor:pointer;position:relative;
          transition:all 0.3s ease
        }
        .saved-address:hover{border-color:#667eea;transform:translateY(-2px)}
        .saved-address.selected{
          border-color:#667eea;
          background:linear-gradient(135deg,rgba(102,126,234,.1),rgba(118,75,162,.1))
        }
        .saved-address input{position:absolute;top:1rem;right:1rem}
        .saved-address h5{margin:0 0 0.5rem;color:#2c3e50;font-weight:600}
        .saved-address p{margin:0.25rem 0;color:#666;font-size:0.9rem}

        .payment-option{
          border:2px solid #e9ecef;border-radius:.75rem;
          padding:1.2rem;margin-bottom:1rem;cursor:pointer;
          display:flex;gap:1rem;align-items:center;
          transition:all 0.3s ease
        }
        .payment-option:hover{border-color:#667eea;transform:translateY(-2px)}
        .payment-option.selected{
          border-color:#667eea;
          background:linear-gradient(135deg,rgba(102,126,234,.1),rgba(118,75,162,.1))
        }

        .payment-icon{
          width:55px;height:55px;background:#f1f3f5;
          display:flex;align-items:center;justify-content:center;
          font-size:1.8rem;border-radius:.5rem
        }

        .order-summary-box{
          background:linear-gradient(135deg,#667eea,#764ba2);
          color:#fff;border-radius:1rem;padding:2rem;position:sticky;top:90px
        }

        .order-summary-box h2{border:none;padding:0;margin-bottom:1.5rem}

        .summary-item{
          display:flex;gap:1rem;border-bottom:1px solid rgba(255,255,255,.2);
          padding-bottom:1rem;margin-bottom:1rem
        }
        .summary-item img{
          width:60px;height:60px;border-radius:.5rem;object-fit:cover;
          border:2px solid rgba(255,255,255,0.3)
        }
        .summary-item > div{flex:1}
        .summary-item > div > div:first-child{font-weight:600;margin-bottom:0.25rem}
        .summary-item small{opacity:0.8}

        .summary-row,.summary-total{
          display:flex;justify-content:space-between;margin:.5rem 0
        }
        .summary-total{
          font-size:1.4rem;font-weight:700;margin-top:1rem;
          padding-top:1rem;border-top:2px solid rgba(255,255,255,0.3)
        }

        .btn-place-order{
          width:100%;padding:1.2rem;background:#fff;color:#667eea;
          border:none;border-radius:.75rem;font-weight:700;margin-top:1.5rem;
          cursor:pointer;transition:all 0.3s;font-size:1.1rem
        }
        .btn-place-order:hover:not(:disabled){
          transform:translateY(-2px);
          box-shadow:0 8px 20px rgba(0,0,0,0.2)
        }
        .btn-place-order:disabled{
          opacity:0.6;cursor:not-allowed
        }

        .security-badge{
          border-top:2px solid rgba(255,255,255,.3);
          margin-top:1.5rem;padding-top:1.2rem;font-size:.9rem;
          text-align:center;opacity:0.9
        }

        .debug-info{
          background:#1e293b;color:#0f0;padding:1rem;
          border-radius:0.5rem;margin-top:1rem;font-family:monospace;
          font-size:0.85rem;max-height:200px;overflow-y:auto;
        }
      `}</style>

      <div className="checkout-page">
        <div className="checkout-container">
          <div style={{ marginBottom: '1.5rem' }}>
            <h1 style={{
              margin: 0,
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontSize: '2.6rem',
              fontWeight: '800'
            }}>
              🛍️ Checkout
            </h1>

            <p style={{
              margin: '0.75rem 0 0 0',
              color: '#6c757d',
              fontSize: '1rem'
            }}>
              Already a customer?{' '}
              <button
                onClick={() => { setAuthMode('login'); setShowAuthModal(true); }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#667eea',
                  fontWeight: '700',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  padding: 0
                }}
              >
                Sign In
              </button>{' '}
              or{' '}
              <button
                onClick={() => { setAuthMode('signup'); setShowAuthModal(true); }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#667eea',
                  fontWeight: '700',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  padding: 0
                }}
              >
                Sign Up
              </button>{' '}
              to complete checkout.
            </p>


          </div>

          {/* Checkout Content - Always Visible */}
          <div className="checkout-content" style={{
            opacity: 1,
            pointerEvents: 'auto',
            filter: 'none'
          }}>
            <div>
              <div className="checkout-card">
                <h2>📍 Delivery Address</h2>
                {savedAddresses.map((addr, i) => (
                  <div
                    key={i}
                    className={`saved-address ${selectedAddress === i ? 'selected' : ''}`}
                    onClick={() => setSelectedAddress(i)}
                  >
                    <input type="radio" checked={selectedAddress === i} readOnly />
                    <h5>{addr.type} - {addr.name}</h5>
                    <p>{addr.address}</p>
                    <p>{addr.city}, {addr.state} - {addr.pincode}</p>
                    <p>📞 {addr.phone}</p>
                  </div>
                ))}
              </div>

              <div className="checkout-card">
                <h2>💳 Payment Method</h2>
                {[
                  { value: 'cod', label: 'Cash on Delivery', icon: '💵' },
                  { value: 'upi', label: 'UPI Payment', icon: '📱' },
                  { value: 'card', label: 'Credit/Debit Card', icon: '💳' },
                  { value: 'wallet', label: 'Digital Wallet', icon: '👛' }
                ].map(m => (
                  <div
                    key={m.value}
                    className={`payment-option ${selectedPayment === m.value ? 'selected' : ''}`}
                    onClick={() => setSelectedPayment(m.value)}
                  >
                    <input type="radio" checked={selectedPayment === m.value} readOnly />
                    <div className="payment-icon">{m.icon}</div>
                    <div>
                      <strong>{m.label}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-summary-box">
              <h2>📋 Order Summary</h2>

              {cartItems.map((item, i) => (
                <div className="summary-item" key={i}>
                  <img
                    src={item.image || 'https://via.placeholder.com/60'}
                    alt={item.name}
                    onError={(e) => e.target.src = 'https://via.placeholder.com/60?text=No+Image'}
                  />
                  <div>
                    <div>{item.name}</div>
                    <small>Qty: {item.quantity} × ₹{item.price}</small>
                    <div style={{marginTop:'0.5rem',fontWeight:'600'}}>₹{item.price * item.quantity}</div>
                  </div>
                </div>
              ))}

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE 🎉' : `₹${shipping}`}</span>
              </div>
              <div className="summary-row">
                <span>Tax (18%)</span>
                <span>₹{tax}</span>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              <button
                className="btn-place-order"
                onClick={placeOrder}
                disabled={placing}
              >
                {placing ? '⏳ Placing Order...' : '🎉 Place Order'}
              </button>

              <div className="security-badge">
                🔒 100% Safe & Secure Payment
              </div>
            </div>
          </div>
        </div>
      </div>

      {showAuthModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.55)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '1rem'
          }}
          onClick={() => setShowAuthModal(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '420px',
              background: 'white',
              borderRadius: '15px',
              padding: '2rem',
              boxShadow: '0 25px 45px rgba(0,0,0,0.25)'
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.45rem', color: '#212529' }}>
                {authMode === 'login' ? 'Sign In' : 'Register'}
              </h2>
              <button
                onClick={() => setShowAuthModal(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#888',
                  fontSize: '1rem',
                  cursor: 'pointer'
                }}
              >
                ✕
              </button>
            </div>

            {authMode === 'login' ? (
              <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={e => setLoginEmail(e.target.value)}
                  required
                  placeholder="Email"
                  style={{ padding: '0.8rem', borderRadius: '0.6rem', border: '1px solid #d0d6e4' }}
                />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={e => setLoginPassword(e.target.value)}
                  required
                  placeholder="Password"
                  style={{ padding: '0.8rem', borderRadius: '0.6rem', border: '1px solid #d0d6e4' }}
                />
                <button
                  type="submit"
                  disabled={loginLoading}
                  style={{ padding: '0.8rem', borderRadius: '0.6rem', border: 'none', color: 'white', background: '#667eea', cursor: 'pointer' }}
                >
                  {loginLoading ? '⏳ Signing in...' : '🔑 Sign In'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <input
                  type="text"
                  value={signupName}
                  onChange={e => setSignupName(e.target.value)}
                  required
                  placeholder="Full Name"
                  style={{ padding: '0.8rem', borderRadius: '0.6rem', border: '1px solid #d0d6e4' }}
                />
                <input
                  type="email"
                  value={signupEmail}
                  onChange={e => setSignupEmail(e.target.value)}
                  required
                  placeholder="Email"
                  style={{ padding: '0.8rem', borderRadius: '0.6rem', border: '1px solid #d0d6e4' }}
                />
                <input
                  type="password"
                  value={signupPassword}
                  onChange={e => setSignupPassword(e.target.value)}
                  required
                  minLength="6"
                  placeholder="Password"
                  style={{ padding: '0.8rem', borderRadius: '0.6rem', border: '1px solid #d0d6e4' }}
                />
                <button
                  type="submit"
                  disabled={loginLoading}
                  style={{ padding: '0.8rem', borderRadius: '0.6rem', border: 'none', color: 'white', background: '#28a745', cursor: 'pointer' }}
                >
                  {loginLoading ? '⏳ Creating...' : '📝 Create Account'}
                </button>
              </form>
            )}

            <div style={{ marginTop: '1rem', textAlign: 'center', color: '#5f646e' }}>
              {authMode === 'login' ? (
                <>Don't have an account? <button type="button" onClick={() => setAuthMode('signup')} style={{ color: '#667eea', border: 'none', background: 'none', cursor: 'pointer', fontWeight: '700' }}>Sign up</button></>
              ) : (
                <>Already have an account? <button type="button" onClick={() => setAuthMode('login')} style={{ color: '#667eea', border: 'none', background: 'none', cursor: 'pointer', fontWeight: '700' }}>Sign in</button></>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Checkout;