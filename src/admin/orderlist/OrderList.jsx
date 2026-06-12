import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';
import { exportToCSV } from '../../utils/exportToCSV';

export default function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('Fetching orders from:', `${API_BASE_URL}/orders.php`);
      const response = await fetch(`${API_BASE_URL}/orders.php`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      console.log('Orders response:', data);

      if (data.success && data.data) {
        console.log('Setting orders:', data.data.length);
        setOrders(data.data);
      } else {
        setError(data.message || 'Failed to fetch orders');
      }
    } catch (err) {
      console.error('❌ Error fetching orders:', err.message);
      setError('Failed to fetch orders: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrderDetails = async (orderId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/orders.php?id=${orderId}`);
      const data = await response.json();

      if (data.success) {
        setSelectedOrder(data.data);
        setShowDetailsModal(true);
      } else {
        alert('Error: ' + data.message);
      }
    } catch (err) {
      alert('Failed to fetch order details: ' + err.message);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    if (!window.confirm(`Change order status to ${newStatus}?`)) return;

    setUpdatingStatus(true);
    try {
      const response = await fetch(`${API_BASE_URL}/orders.php`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: orderId,
          status: newStatus
        })
      });

      const result = await response.json();

      if (result.success) {
        alert('Order status updated successfully!');
        fetchOrders();
        if (selectedOrder && selectedOrder.id === orderId) {
          fetchOrderDetails(orderId);
        }
      } else {
        alert('Error: ' + result.message);
      }
    } catch (err) {
      alert('Failed to update status: ' + err.message);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const deleteOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to delete this order?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/orders.php?id=${orderId}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.success) {
        alert('Order deleted successfully!');
        fetchOrders();
        setShowDetailsModal(false);
      } else {
        alert('Error: ' + data.message);
      }
    } catch (err) {
      alert('Failed to delete order: ' + err.message);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Pending': '#f59e0b',      // Amber/Gold
      'Processing': '#8b5cf6',   // Purple (more distinct from blue)
      'Shipped': '#06b6d4',      // Cyan
      'Delivered': '#10b981',    // Green
      'Cancelled': '#ef4444'     // Red
    };
    return colors[status] || '#94a3b8';
  };

  const getStatusIcon = (status) => {
    const normalizedStatus = status?.toLowerCase().trim();
    const icons = {
      'pending': '📋',
      'processing': '⚙️',
      'shipped': '🚚',
      'delivered': '✅',
      'cancelled': '❌'
    };
    return icons[normalizedStatus] || '📦';
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.order_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer_email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      <style>{`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --dark-bg: #0f172a;
          --dark-card: #1e293b;
          --border-glow: rgba(6, 182, 212, 0.2);
        }

        body {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
          min-height: 100vh;
          color: #fff;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .order-container {
          padding: 2rem;
          max-width: 100%;
          width: 100%;
          margin: 0;
          box-sizing: border-box;
          color: #fff;
        }

        .header-card {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-glow);
          padding: 1.5rem 2rem;
          margin: -2rem -2rem 2rem -2rem;
          border-radius: 0;
          box-sizing: border-box;
          width: 100%;
        }

        .page-title {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: bold;
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .stats-row {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
          flex-wrap: wrap;
        }

        .stat-box {
          flex: 1;
          min-width: 150px;
          background: rgba(20, 30, 48, 0.6);
          border: 1px solid var(--border-glow);
          border-radius: 0.75rem;
          padding: 1rem;
          text-align: center;
          transition: all 0.3s;
        }

        .stat-box:hover {
          background: rgba(30, 41, 59, 0.8);
          border-color: var(--electric-cyan);
        }

        .stat-value {
          font-size: 1.8rem;
          font-weight: bold;
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .stat-label {
          color: #94a3b8;
          font-size: 0.9rem;
          margin-top: 0.25rem;
        }

        .controls-card {
          background: rgba(30, 41, 59, 0.5);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1.5rem;
          margin-bottom: 2rem;
        }

        .search-input, .form-select {
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid var(--border-glow);
          color: #fff;
          border-radius: 0.5rem;
          padding: 0.75rem 1rem;
        }

        .search-input:focus, .form-select:focus {
          background: rgba(15, 23, 42, 0.7);
          border-color: var(--electric-cyan);
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.2);
          color: #fff;
          outline: none;
        }

        .form-select option {
          background: #1e293b;
          color: #fff;
        }

        .search-input::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.7) inset !important;
          -webkit-text-fill-color: #fff !important;
        }

        .search-input::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.7) inset !important;
          -webkit-text-fill-color: #fff !important;
        }

        .search-input::placeholder {
          color: #94a3b8;
        }

        .btn-outline-custom {
          background: transparent;
          border: 1px solid var(--electric-cyan);
          color: var(--electric-cyan);
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          transition: all 0.3s;
          cursor: pointer;
        }

        .btn-outline-custom:hover {
          background: rgba(6, 182, 212, 0.1);
        }

        .orders-table-card {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1.5rem;
          overflow-x: auto;
        }

        .table {
          color: #fff;
          margin-bottom: 0;
          background: transparent !important;
        }

        .table thead th {
          background: rgba(30, 41, 59, 0.95) !important;
          border-bottom: 2px solid rgba(6, 182, 212, 0.3) !important;
          color: #06b6d4 !important;
          font-weight: 700 !important;
          border-top: none !important;
          padding: 1rem !important;
          white-space: nowrap;
          text-transform: uppercase;
          font-size: 0.85rem;
          letter-spacing: 0.5px;
        }

        .table tbody tr {
          border-bottom: 1px solid rgba(6, 182, 212, 0.15) !important;
          transition: all 0.3s;
          background: rgba(20, 30, 48, 0.8) !important;
        }

        .table tbody tr:hover {
          background: rgba(30, 41, 59, 0.95) !important;
          box-shadow: inset 0 0 15px rgba(6, 182, 212, 0.2);
        }

        .table tbody tr:nth-child(even) {
          background: rgba(15, 23, 42, 0.6) !important;
        }

        .table tbody tr:nth-child(even):hover {
          background: rgba(30, 41, 59, 0.95) !important;
        }

        .table tbody td {
          border: none !important;
          padding: 1rem !important;
          vertical-align: middle;
          color: #e2e8f0 !important;
          background: transparent !important;
        }

        .order-id {
          color: var(--electric-cyan);
          font-family: 'Courier New', monospace;
          font-weight: 600;
        }

        .customer-name {
          font-weight: 600;
          color: #fff;
        }

        .customer-email {
          color: #94a3b8;
          font-size: 0.85rem;
        }

        .status-badge {
          padding: 0.5rem 1rem;
          border-radius: 2rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: white;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.2);
          white-space: nowrap;
        }

        .status-badge.pending {
          background: #f59e0b !important;
        }

        .status-badge.processing {
          background: #8b5cf6 !important;
        }

        .status-badge.shipped {
          background: #06b6d4 !important;
        }

        .status-badge.delivered {
          background: #10b981 !important;
        }

        .status-badge.cancelled {
          background: #ef4444 !important;
        }

        .action-btn {
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.3);
          color: #06b6d4;
          padding: 0.5rem 0.75rem;
          border-radius: 0.4rem;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
        }

        .action-btn:hover {
          background: rgba(6, 182, 212, 0.2);
          border-color: rgba(6, 182, 212, 0.6);
          color: #fff;
        }

        .action-btn.delete {
          color: #ef4444;
          border-color: rgba(239, 68, 68, 0.3);
        }

        .action-btn.delete:hover {
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.6);
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          padding: 2rem;
        }

        .modal-content {
          background: rgba(30, 41, 59, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 2rem;
          max-width: 800px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .modal-title {
          color: var(--electric-cyan);
          font-size: 1.5rem;
          font-weight: bold;
        }

        .close-btn {
          background: transparent;
          border: none;
          color: #94a3b8;
          font-size: 1.5rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .close-btn:hover {
          color: #ef4444;
          transform: rotate(90deg);
        }

        .detail-section {
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid var(--border-glow);
          border-radius: 0.5rem;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .detail-title {
          color: var(--electric-cyan);
          font-weight: 600;
          margin-bottom: 1rem;
          font-size: 1.1rem;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(6, 182, 212, 0.1);
        }

        .detail-row:last-child {
          border-bottom: none;
        }

        .detail-label {
          color: #94a3b8;
        }

        .detail-value {
          color: #fff;
          font-weight: 600;
        }

        .item-card {
          background: rgba(15, 23, 42, 0.3);
          border: 1px solid var(--border-glow);
          border-radius: 0.5rem;
          padding: 1rem;
          margin-bottom: 1rem;
          display: flex;
          gap: 1rem;
        }

        .item-image {
          width: 80px;
          height: 80px;
          border-radius: 0.5rem;
          object-fit: cover;
          border: 1px solid var(--border-glow);
        }

        .item-info {
          flex: 1;
        }

        .item-name {
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .item-sku {
          color: #94a3b8;
          font-size: 0.85rem;
          font-family: 'Courier New', monospace;
        }

        .status-select {
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid var(--border-glow);
          color: #fff;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          cursor: pointer;
          font-weight: 600;
        }

        .loading-spinner {
          text-align: center;
          padding: 3rem;
          color: var(--electric-cyan);
          font-size: 1.2rem;
        }

        .error-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid #ef4444;
          color: #ef4444;
          padding: 1rem;
          border-radius: 0.5rem;
          margin-bottom: 1rem;
        }
      `}</style>

      <div className="order-container">
        <div className="header-card">
          <h1 className="page-title">📦 Order Management</h1>
          <p className="text-muted mb-0">Manage all customer orders</p>

          <div className="stats-row">
            <div className="stat-box">
              <div className="stat-value">{orders.length}</div>
              <div className="stat-label">Total Orders</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">{orders.filter(o => o.status === 'Pending').length}</div>
              <div className="stat-label">Pending</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">{orders.filter(o => o.status === 'Processing').length}</div>
              <div className="stat-label">Processing</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">{orders.filter(o => o.status === 'Delivered').length}</div>
              <div className="stat-label">Delivered</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">₹{orders.reduce((sum, o) => sum + parseFloat(o.total_amount || 0), 0).toLocaleString()}</div>
              <div className="stat-label">Total Revenue</div>
            </div>
          </div>
        </div>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        <div className="controls-card">
          <div className="row g-3">
            <div className="col-md-6">
              <input
                type="text"
                className="search-input w-100"
                placeholder="🔍 Search by Order ID, Customer Name or Email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div className="col-md-1">
              <button className="btn-outline-custom w-100" onClick={fetchOrders}>
                🔄 Refresh
              </button>
            </div>
            <div className="col-md-2">
              <button 
                className="btn-outline-custom w-100" 
                onClick={() => {
                  if (filteredOrders.length === 0) {
                    alert('No orders to download');
                    return;
                  }
                  exportToCSV(filteredOrders, 'orders', ['id', 'order_number', 'customer_name', 'customer_email', 'total_items', 'total_amount', 'payment_method', 'status', 'created_at']);
                }}
                style={{ color: '#10b981', borderColor: '#10b981' }}
              >
                ⬇️ Download
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="loading-spinner">
            ⏳ Loading orders...
          </div>
        ) : (
          <div className="orders-table-card">
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map(order => (
                    <tr key={order.id}>
                      <td>
                        <span className="order-id">{order.order_number}</span>
                      </td>
                      <td>
                        <div className="customer-name">{order.customer_name}</div>
                        <div className="customer-email">{order.customer_email}</div>
                      </td>
                      <td>
                        <span className="badge bg-secondary">{order.total_items} items</span>
                      </td>
                      <td className="fw-bold" style={{color: '#10b981'}}>₹{parseFloat(order.total_amount).toLocaleString()}</td>
                      <td>
                        <span className="badge bg-info">{order.payment_method}</span>
                      </td>
                      <td style={{color: '#94a3b8'}}>
                        {new Date(order.created_at).toLocaleDateString('en-IN')}
                      </td>
                      <td>
                        <span
                          className={`status-badge ${order.status?.toLowerCase()}`}
                        >
                          {getStatusIcon(order.status)} {order.status}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <button
                            className="action-btn"
                            onClick={() => fetchOrderDetails(order.id)}
                            title="View Details"
                          >
                            👁️ View
                          </button>
                          <button
                            className="action-btn delete"
                            onClick={() => deleteOrder(order.id)}
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredOrders.length === 0 && (
              <div className="text-center py-5 text-muted">
                <div style={{ fontSize: '3rem' }}>📭</div>
                <p className="mt-3">No orders found</p>
              </div>
            )}
          </div>
        )}

        {/* Order Details Modal */}
        {showDetailsModal && selectedOrder && (
          <div className="modal-overlay" onClick={() => setShowDetailsModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2 className="modal-title">Order Details - {selectedOrder.order_number}</h2>
                <button className="close-btn" onClick={() => setShowDetailsModal(false)}>
                  ✕
                </button>
              </div>

              {/* Customer Info */}
              <div className="detail-section">
                <div className="detail-title">👤 Customer Information</div>
                <div className="detail-row">
                  <span className="detail-label">Name:</span>
                  <span className="detail-value">{selectedOrder.customer_name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{selectedOrder.customer_email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Phone:</span>
                  <span className="detail-value">{selectedOrder.customer_phone}</span>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="detail-section">
                <div className="detail-title">📍 Shipping Address</div>
                <div className="detail-row">
                  <span className="detail-label">Address:</span>
                  <span className="detail-value">{selectedOrder.shipping_address}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">City:</span>
                  <span className="detail-value">{selectedOrder.shipping_city}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">State:</span>
                  <span className="detail-value">{selectedOrder.shipping_state}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Pincode:</span>
                  <span className="detail-value">{selectedOrder.shipping_pincode}</span>
                </div>
              </div>

              {/* Order Items */}
              <div className="detail-section">
                <div className="detail-title">🛍️ Order Items</div>
                {selectedOrder.items && selectedOrder.items.map((item, index) => (
                  <div key={index} className="item-card">
                    <img
                      src={item.product_image || 'https://via.placeholder.com/80'}
                      alt={item.product_name}
                      className="item-image"
                      onError={(e) => e.target.src = 'https://via.placeholder.com/80?text=No+Image'}
                    />
                    <div className="item-info">
                      <div className="item-name">{item.product_name}</div>
                      <div className="item-sku">SKU: {item.product_sku}</div>
                      <div className="mt-2">
                        <span className="badge bg-secondary me-2">Qty: {item.quantity}</span>
                        <span className="badge bg-success">₹{item.price} × {item.quantity} = ₹{item.subtotal}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Payment & Status */}
              <div className="detail-section">
                <div className="detail-title">💳 Payment & Status</div>
                <div className="detail-row">
                  <span className="detail-label">Payment Method:</span>
                  <span className="detail-value">{selectedOrder.payment_method}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Payment Status:</span>
                  <span className="detail-value">{selectedOrder.payment_status}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Total Amount:</span>
                  <span className="detail-value" style={{color: '#10b981', fontSize: '1.2rem'}}>
                    ₹{parseFloat(selectedOrder.total_amount).toLocaleString()}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Order Status:</span>
                  <select
                    className="status-select"
                    value={selectedOrder.status}
                    onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value)}
                    disabled={updatingStatus}
                    style={{background: getStatusColor(selectedOrder.status)}}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {selectedOrder.notes && (
                <div className="detail-section">
                  <div className="detail-title">📝 Order Notes</div>
                  <p style={{color: '#94a3b8', margin: 0}}>{selectedOrder.notes}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}