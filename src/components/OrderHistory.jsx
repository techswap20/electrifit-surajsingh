import { useState, useEffect } from 'react';

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [currentFilter, setCurrentFilter] = useState('all');
  const [selectedOrderIndex, setSelectedOrderIndex] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('orders');
    if (stored) setOrders(JSON.parse(stored));
  }, []);

  useEffect(() => {
    if (orders.length > 0) {
      localStorage.setItem('orders', JSON.stringify(orders));
    }
  }, [orders]);

  const filteredOrders =
    currentFilter === 'all'
      ? orders
      : orders.filter((o) => o.status === currentFilter);

  const cancelOrder = (index) => {
    if (!window.confirm('Cancel this order?')) return;
    setOrders((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], status: 'Cancelled' };
      return copy;
    });
  };

  const reorder = (index) => {
    const order = orders[index];
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    order.items.forEach((i) => cart.push(i));
    localStorage.setItem('cart', JSON.stringify(cart));
    window.location.href = '/cart';
  };

  const selectedOrder =
    selectedOrderIndex !== null ? orders[selectedOrderIndex] : null;

  return (
    <>
      {/* ================= INLINE CSS ================= */}
      <style>{`
        .orders-container {
          max-width: 1200px;
          margin: auto;
          padding: 2rem 1rem;
          font-family: system-ui, sans-serif;
        }

        h1 {
          text-align: center;
          margin-bottom: 2rem;
        }

        .filter-tabs {
          display: flex;
          gap: .5rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .filter-tab {
          padding: .5rem 1rem;
          border-radius: 20px;
          cursor: pointer;
          background: #eee;
        }

        .filter-tab.active {
          background: #2563eb;
          color: #fff;
        }

        .orders-list {
          display: grid;
          gap: 1.5rem;
        }

        .order-card {
          background: #fff;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 5px 20px rgba(0,0,0,.08);
        }

        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .order-id {
          font-weight: 600;
        }

        .status-badge {
          padding: .3rem .8rem;
          border-radius: 20px;
          font-size: .85rem;
          background: #eee;
        }

        .status-pending { background:#fde68a }
        .status-confirmed { background:#bfdbfe }
        .status-shipped { background:#a7f3d0 }
        .status-delivered { background:#86efac }
        .status-cancelled { background:#fecaca }

        .order-items {
          display: grid;
          gap: 1rem;
        }

        .order-item {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .order-item img {
          width: 70px;
          height: 70px;
          object-fit: cover;
          border-radius: 8px;
        }

        .order-footer {
          margin-top: 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .btn-action {
          padding: .5rem 1rem;
          border-radius: 8px;
          border: none;
          cursor: pointer;
        }

        .btn-track { background:#2563eb; color:#fff }
        .btn-cancel { background:#ef4444; color:#fff }
        .btn-reorder { background:#16a34a; color:#fff }

        /* MODAL */
        .order-modal {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 999;
          padding: 1rem;
        }

        .modal-content {
          background: #fff;
          padding: 2rem;
          border-radius: 12px;
          max-width: 800px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
        }

        .close-btn {
          position: absolute;
          top: 10px;
          right: 15px;
          font-size: 2rem;
          background: none;
          border: none;
          cursor: pointer;
        }

        .timeline {
          display: grid;
          gap: .75rem;
          margin: 1rem 0;
        }

        .timeline-item.completed {
          color: green;
          font-weight: 600;
        }

        .modal-item {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .modal-item img {
          width: 70px;
          border-radius: 8px;
        }

        .total-breakdown {
          border-top: 1px solid #ddd;
          padding-top: 1rem;
        }

        .breakdown-row,
        .total-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: .5rem;
        }

        .total-row {
          font-weight: bold;
          font-size: 1.1rem;
        }
      `}</style>

      {/* ================= JSX ================= */}
      <div className="orders-container">
        <h1>📦 My Orders</h1>

        <div className="filter-tabs">
          {['all','Pending','Confirmed','Shipped','Delivered','Cancelled'].map(s => (
            <div
              key={s}
              className={`filter-tab ${currentFilter===s?'active':''}`}
              onClick={() => setCurrentFilter(s)}
            >
              {s === 'all' ? 'All Orders' : s}
            </div>
          ))}
        </div>

        <div className="orders-list">
          {filteredOrders.map((order, i) => {
            const index = orders.indexOf(order);
            return (
              <div className="order-card" key={order.id}>
                <div className="order-header">
                  <div>
                    <div className="order-id">Order #{order.id}</div>
                    <small>{new Date(order.date).toLocaleDateString()}</small>
                  </div>
                  <span className={`status-badge status-${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>

                <div className="order-items">
                  {order.items.map((item, k) => (
                    <div className="order-item" key={k}>
                      <img src={item.image || 'https://via.placeholder.com/80'} />
                      <div>
                        <strong>{item.name}</strong>
                        <div>Qty: {item.quantity}</div>
                        <div>₹{item.price * item.quantity}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <strong>Total: ₹{order.total}</strong>
                  <div>
                    <button className="btn-action btn-track" onClick={()=>setSelectedOrderIndex(index)}>View</button>
                    {order.status==='Pending' &&
                      <button className="btn-action btn-cancel" onClick={()=>cancelOrder(index)}>Cancel</button>}
                    {order.status==='Delivered' &&
                      <button className="btn-action btn-reorder" onClick={()=>reorder(index)}>Reorder</button>}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {selectedOrder && (
          <div className="order-modal" onClick={()=>setSelectedOrderIndex(null)}>
            <div className="modal-content" onClick={e=>e.stopPropagation()}>
              <button className="close-btn" onClick={()=>setSelectedOrderIndex(null)}>×</button>
              <h2>Order #{selectedOrder.id}</h2>
              <div className="timeline">
                <div className="timeline-item completed">Order Placed</div>
                <div className={`timeline-item ${selectedOrder.status!=='Pending'?'completed':''}`}>Confirmed</div>
                <div className={`timeline-item ${['Shipped','Delivered'].includes(selectedOrder.status)?'completed':''}`}>Shipped</div>
                <div className={`timeline-item ${selectedOrder.status==='Delivered'?'completed':''}`}>Delivered</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
