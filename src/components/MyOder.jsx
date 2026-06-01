import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { API_BASE_URL } from '../config/api';

const MyOrders = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [orders, setOrders] = useState([]);
  const [currentFilter, setCurrentFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('orders');
  const [userProfile, setUserProfile] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'profile') {
      setActiveTab('profile');
    } else if (tabParam === 'orders') {
      setActiveTab('orders');
    }
    loadOrders();
    loadUserProfile();
  }, [searchParams]);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const userId = localStorage.getItem('userId') || 1;
      const response = await fetch(`${API_BASE_URL}/orders.php?user_id=${userId}`);
      const data = await response.json();

      if (data.success) {
        let fetchedOrders = data.data;
        if (currentFilter !== 'all') {
          fetchedOrders = fetchedOrders.filter(o => o.status === currentFilter);
        }
        setOrders(fetchedOrders);
      }
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserProfile = async () => {
    try {
      const userId = localStorage.getItem('userId') || 1;
      const response = await fetch(`${API_BASE_URL}/users.php?id=${userId}`);
      const data = await response.json();
      
      if (data.success && data.data) {
        const user = data.data;
        setUserProfile({
          name: user.name || '',
          email: user.email || '',
          phone: user.phone || '',
          address: user.address || ''
        });
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
      // Load from localStorage as fallback
      const storedName = localStorage.getItem('userName') || '';
      const storedEmail = localStorage.getItem('userEmail') || '';
      setUserProfile(prev => ({
        ...prev,
        name: storedName,
        email: storedEmail
      }));
    }
  };

  const updateUserProfile = async (e) => {
    e.preventDefault();
    setProfileLoading(true);

    try {
      const userId = localStorage.getItem('userId') || 1;
      const response = await fetch(`${API_BASE_URL}/users.php`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: userId,
          ...userProfile
        })
      });

      const result = await response.json();
      if (result.success) {
        alert('✅ Profile updated successfully!');
        localStorage.setItem('userName', userProfile.name);
        setEditingProfile(false);
      } else {
        alert('Error: ' + result.message);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile!');
    } finally {
      setProfileLoading(false);
    }
  };

  const cancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/orders.php`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: orderId,
          status: 'Cancelled'
        })
      });

      const result = await response.json();

      if (result.success) {
        alert('✅ Order cancelled successfully!');
        loadOrders();
      } else {
        alert('Error: ' + result.message);
      }
    } catch (error) {
      console.error('Failed to cancel order:', error);
      alert('Failed to cancel order!');
    }
  };

  const reorder = async (orderId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders.php?id=${orderId}`);
      const data = await response.json();

      if (data.success && data.data.items) {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');

        data.data.items.forEach(item => {
          cart.push({
            id: item.product_id,
            name: item.product_name,
            price: item.price,
            quantity: item.quantity,
            image: item.product_image
          });
        });

        localStorage.setItem('cart', JSON.stringify(cart));
        alert('✅ Items added to cart!');
        navigate('/cart');
      }
    } catch (error) {
      console.error('Failed to reorder:', error);
      alert('Failed to add items to cart!');
    }
  };

  return (
    <>
      <style>{`
        .account-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 3rem 1rem;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .account-container {
          max-width: 1200px;
          margin: auto;
        }

        .account-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .account-header h1 {
          font-size: 2.8rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 0.5rem;
        }

        .account-header p {
          color: #64748b;
          font-size: 1.1rem;
        }

        .tab-navigation {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
          background: white;
          border-radius: 1rem;
          padding: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          justify-content: center;
          flex-wrap: wrap;
        }

        .tab-btn {
          padding: 0.8rem 2rem;
          border: none;
          background: transparent;
          cursor: pointer;
          font-weight: 600;
          font-size: 1rem;
          border-bottom: 3px solid transparent;
          transition: all 0.3s ease;
          color: #64748b;
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .tab-btn:hover {
          color: #0ba0cd;
        }

        .tab-btn.active {
          color: #0ba0cd;
          border-bottom-color: #0ba0cd;
        }

        .tab-btn svg {
          flex-shrink: 0;
          color: inherit;
        }

        .tab-content {
          animation: fadeIn 0.3s ease-in;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* ORDERS TAB */
        .filter-tabs {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
          justify-content: center;
        }

        .filter-tab {
          padding: 0.7rem 1.4rem;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 0.5rem;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          color: #64748b;
          font-size: 0.95rem;
        }

        .filter-tab:hover {
          border-color: #0ba0cd;
          color: #0ba0cd;
        }

        .filter-tab.active {
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          border-color: #0ba0cd;
        }

        .order-card {
          background: white;
          border-radius: 1rem;
          padding: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          margin-bottom: 2rem;
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
        }

        .order-card:hover {
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        }

        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 1.5rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .order-info h3 {
          font-size: 1.3rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 0.3rem;
        }

        .order-date {
          color: #94a3b8;
          font-size: 0.9rem;
        }

        .status-badge {
          padding: 0.6rem 1.5rem;
          border-radius: 2rem;
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .status-pending { background: #fef3c7; color: #92400e; }
        .status-processing { background: #dbeafe; color: #0c4a6e; }
        .status-shipped { background: #cffafe; color: #164e63; }
        .status-delivered { background: #dcfce7; color: #166534; }
        .status-cancelled { background: #fee2e2; color: #7f1d1d; }

        .order-items {
          display: grid;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .order-item {
          display: flex;
          gap: 1.2rem;
          align-items: center;
          background: #f8fafc;
          padding: 1.2rem;
          border-radius: 0.75rem;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }

        .order-item:hover {
          background: #f1f5f9;
          border-color: #0ba0cd;
        }

        .order-item img {
          width: 90px;
          height: 90px;
          border-radius: 0.75rem;
          object-fit: cover;
          border: 1px solid #e2e8f0;
        }

        .order-item-info h5 {
          font-size: 1rem;
          font-weight: 600;
          color: #0f172a;
          margin: 0 0 0.5rem;
        }

        .order-item-info p {
          margin: 0.3rem 0;
          color: #64748b;
          font-size: 0.9rem;
        }

        .item-price {
          font-weight: 700;
          color: #0ba0cd;
          font-size: 1.1rem;
        }

        .order-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 2px solid #e2e8f0;
          padding-top: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .order-total {
          font-size: 1.8rem;
          font-weight: 700;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .order-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .order-actions button {
          padding: 0.8rem 2rem;
          border: none;
          border-radius: 0.5rem;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.95rem;
        }

        .btn-cancel {
          background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
        }

        .btn-cancel:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(220, 53, 69, 0.3);
        }

        .btn-reorder {
          background: linear-gradient(135deg, #28a745 0%, #1e7e34 100%);
        }

        .btn-reorder:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(40, 167, 69, 0.3);
        }

        /* ACCOUNT TAB */
        .profile-card {
          background: white;
          border-radius: 1rem;
          padding: 2.5rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid #e2e8f0;
          max-width: 700px;
          margin: 0 auto;
        }

        .profile-header {
          text-align: center;
          margin-bottom: 2.5rem;
          padding-bottom: 2rem;
          border-bottom: 2px solid #e2e8f0;
        }

        .profile-avatar {
          width: 120px;
          height: 120px;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          margin: 0 auto 1rem;
          box-shadow: 0 4px 15px rgba(31, 58, 135, 0.3);
          color: white;
        }

        .profile-header h2 {
          font-size: 1.8rem;
          color: #0f172a;
          margin: 0 0 0.3rem;
          font-weight: 700;
        }

        .profile-header p {
          color: #64748b;
          margin: 0;
        }

        .profile-form {
          display: grid;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group label {
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }

        .form-group input,
        .form-group textarea {
          padding: 0.9rem 1.2rem;
          border: 2px solid #e2e8f0;
          border-radius: 0.5rem;
          font-size: 1rem;
          font-family: inherit;
          transition: all 0.3s ease;
          background: #f8fafc;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #0ba0cd;
          background: white;
          box-shadow: 0 0 0 3px rgba(11, 160, 205, 0.1);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 100px;
        }

        .form-actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 2px solid #e2e8f0;
        }

        .btn-primary {
          flex: 1;
          padding: 1rem;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          border: none;
          border-radius: 0.5rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1rem;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(31, 58, 135, 0.3);
        }

        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .btn-secondary {
          flex: 1;
          padding: 1rem;
          background: #e2e8f0;
          color: #0f172a;
          border: none;
          border-radius: 0.5rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1rem;
        }

        .btn-secondary:hover {
          background: #cbd5e1;
        }

        .empty-message {
          text-align: center;
          background: white;
          padding: 4rem 2rem;
          border-radius: 1rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid #e2e8f0;
        }

        .empty-message .emoji {
          font-size: 5rem;
          margin-bottom: 1rem;
        }

        .empty-message h3 {
          font-size: 1.5rem;
          color: #0f172a;
          margin: 0 0 0.5rem;
        }

        .empty-message p {
          color: #64748b;
          margin: 0 0 1.5rem;
        }

        .empty-message button {
          padding: 0.9rem 2rem;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          border: none;
          border-radius: 0.5rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .empty-message button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(31, 58, 135, 0.3);
        }

        .loading-spinner {
          text-align: center;
          padding: 3rem;
          color: #0ba0cd;
          font-size: 1.2rem;
          font-weight: 600;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .info-box {
          background: #f8fafc;
          padding: 1.5rem;
          border-radius: 0.75rem;
          border: 1px solid #e2e8f0;
        }

        .info-box label {
          display: block;
          color: #94a3b8;
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .info-box p {
          color: #0f172a;
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0;
        }

        @media (max-width: 768px) {
          .account-header h1 {
            font-size: 2rem;
          }

          .tab-navigation {
            gap: 0.5rem;
          }

          .tab-btn {
            padding: 0.6rem 1.2rem;
            font-size: 0.9rem;
          }

          .order-card,
          .profile-card {
            padding: 1.5rem;
          }

          .order-footer {
            flex-direction: column;
            align-items: flex-start;
          }

          .order-actions {
            width: 100%;
          }

          .order-actions button {
            flex: 1;
          }
        }
      `}</style>

      <div className="account-page">
        <div className="account-container">
          <div className="account-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#0ba0cd' }}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              <h1 style={{ margin: 0 }}>My Account</h1>
            </div>
            <p>Manage your orders and profile information</p>
          </div>

          {/* TAB NAVIGATION */}
          <div className="tab-navigation">
            <button
              className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}><path d="M9 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"></path><path d="M6 4h12"></path><path d="M6 20h12"></path></svg>
              My Orders
            </button>
            <button
              className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}><circle cx="12" cy="12" r="1"></circle><path d="M19.07 4.93a10 10 0 0 0-14.14 0M4.93 4.93a10 10 0 0 0 14.14 14.14M6.34 6.34a8 8 0 0 0 11.32 11.32"></path></svg>
              Account Details
            </button>
          </div>

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="tab-content">
              <div className="filter-tabs">
                {['all', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(f => (
                  <div
                    key={f}
                    className={`filter-tab ${currentFilter === f ? 'active' : ''}`}
                    onClick={() => setCurrentFilter(f)}
                  >
                    {f === 'all' ? 'All Orders' : f}
                  </div>
                ))}
              </div>

              {loading ? (
                <div className="loading-spinner">⏳ Loading your orders...</div>
              ) : orders.length === 0 ? (
                <div className="empty-message">
                  <div className="emoji">📦</div>
                  <h3>No Orders Yet</h3>
                  <p>Start shopping to see your orders here</p>
                  <button onClick={() => navigate('/shop')}>Continue Shopping</button>
                </div>
              ) : (
                orders.map((order) => (
                  <div className="order-card" key={order.id}>
                    <div className="order-header">
                      <div className="order-info">
                        <h3>Order #{order.order_number}</h3>
                        <div className="order-date">
                          {new Date(order.created_at).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </div>
                      </div>
                      <span className={`status-badge status-${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </div>

                    <div className="order-items">
                      {order.items && order.items.map((item, i) => (
                        <div className="order-item" key={i}>
                          <img
                            src={item.product_image || 'https://via.placeholder.com/90'}
                            alt={item.product_name}
                            onError={(e) => e.target.src = 'https://via.placeholder.com/90?text=No+Image'}
                          />
                          <div className="order-item-info">
                            <h5>{item.product_name}</h5>
                            <p>Quantity: <strong>{item.quantity}</strong></p>
                            <p className="item-price">₹{parseFloat(item.subtotal).toLocaleString('en-IN')}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="order-footer">
                      <div className="order-total">₹{parseFloat(order.total_amount).toLocaleString('en-IN')}</div>
                      <div className="order-actions">
                        {order.status === 'Pending' && (
                          <button className="btn-cancel" onClick={() => cancelOrder(order.id)}>
                            Cancel Order
                          </button>
                        )}
                        {order.status === 'Delivered' && (
                          <button className="btn-reorder" onClick={() => reorder(order.id)}>
                            Reorder Items
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="tab-content">
              <div className="profile-card">
                <div className="profile-header">
                  <div className="profile-avatar">
                    <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
                  </div>
                  <h2>{userProfile.name || 'User'}</h2>
                  <p>{userProfile.email}</p>
                </div>

                {!editingProfile ? (
                  <>
                    <div className="info-grid">
                      <div className="info-box">
                        <label>👤 Full Name</label>
                        <p>{userProfile.name || '-'}</p>
                      </div>
                      <div className="info-box">
                        <label>📧 Email</label>
                        <p>{userProfile.email || '-'}</p>
                      </div>
                      <div className="info-box">
                        <label>📞 Phone</label>
                        <p>{userProfile.phone || '-'}</p>
                      </div>
                      <div className="info-box">
                        <label>📍 Address</label>
                        <p>{userProfile.address || '-'}</p>
                      </div>
                    </div>

                    <div className="form-actions">
                      <button className="btn-primary" onClick={() => setEditingProfile(true)}>
                        ✏️ Edit Profile
                      </button>
                    </div>
                  </>
                ) : (
                  <form onSubmit={updateUserProfile} className="profile-form">
                    <div className="form-group">
                      <label>👤 Full Name</label>
                      <input
                        type="text"
                        value={userProfile.name}
                        onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                      />
                    </div>

                    <div className="form-group">
                      <label>📧 Email (Read-only)</label>
                      <input
                        type="email"
                        value={userProfile.email}
                        disabled
                      />
                    </div>

                    <div className="form-group">
                      <label>📞 Phone</label>
                      <input
                        type="tel"
                        value={userProfile.phone}
                        onChange={(e) => setUserProfile({...userProfile, phone: e.target.value})}
                        placeholder="10-digit phone number"
                      />
                    </div>

                    <div className="form-group">
                      <label>📍 Address</label>
                      <textarea
                        value={userProfile.address}
                        onChange={(e) => setUserProfile({...userProfile, address: e.target.value})}
                        placeholder="Enter your full address"
                      />
                    </div>

                    <div className="form-actions">
                      <button
                        type="submit"
                        className="btn-primary"
                        disabled={profileLoading}
                      >
                        {profileLoading ? '💾 Saving...' : '💾 Save Changes'}
                      </button>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                          setEditingProfile(false);
                          loadUserProfile();
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MyOrders;