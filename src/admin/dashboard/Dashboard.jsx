import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';

const DynamicDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    inStock: 0,
    lowStock: 0,
    outOfStock: 0,
    totalCategories: 0,
    totalRevenue: 0
  });
  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const productsRes = await fetch(`${API_BASE_URL}/products.php`);
      const productsData = await productsRes.json();

      const categoriesRes = await fetch(`${API_BASE_URL}/categories.php`);
      const categoriesData = await categoriesRes.json();

      if (productsData.success) {
        const products = productsData.data;

        const inStock = products.filter(p => p.status === 'In Stock').length;
        const lowStock = products.filter(p => p.status === 'Low Stock').length;
        const outOfStock = products.filter(p => p.status === 'Out of Stock').length;

        const totalRevenue = products.reduce((sum, p) => sum + parseFloat(p.price || 0) * parseInt(p.stock || 0), 0);

        setStats({
          totalProducts: products.length,
          inStock,
          lowStock,
          outOfStock,
          totalCategories: categoriesData.success ? categoriesData.data.length : 0,
          totalRevenue
        });

        setRecentProducts(products.slice(0, 5));
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: '📦',
      gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
      change: '+12.5%'
    },
    {
      title: 'In Stock',
      value: stats.inStock,
      icon: '✅',
      gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
      change: '+8.2%'
    },
    {
      title: 'Low Stock',
      value: stats.lowStock,
      icon: '⚠️',
      gradient: 'linear-gradient(135deg, #f59e0b, #f97316)',
      change: '-2.1%'
    },
    {
      title: 'Out of Stock',
      value: stats.outOfStock,
      icon: '❌',
      gradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
      change: '-5.3%'
    },
    {
      title: 'Categories',
      value: stats.totalCategories,
      icon: '📁',
      gradient: 'linear-gradient(135deg, #a855f7, #ec4899)',
      change: '+3.1%'
    },
    {
      title: 'Revenue',
      value: `₹${stats.totalRevenue.toLocaleString('en-IN')}`,
      icon: '💰',
      gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
      change: '+23.1%'
    },
  ];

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

        * {
          box-sizing: border-box;
        }

        body {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
          min-height: 100vh;
          color: #fff;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          overflow-x: hidden;
        }

        /* ─── LAYOUT ─── */
        .dashboard-container {
          padding: 1rem;
          width: 100%;
          max-width: 100%;
          margin: 0;
        }

        @media (min-width: 768px) {
          .dashboard-container {
            padding: 2rem;
          }
        }

        /* ─── NAVBAR ─── */
        .top-navbar {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-glow);
          padding: 1rem;
          margin: -1rem -1rem 1.5rem -1rem;
          width: calc(100% + 2rem);
        }

        @media (min-width: 768px) {
          .top-navbar {
            padding: 1.5rem 2rem;
            margin: -2rem -2rem 2rem -2rem;
            width: calc(100% + 4rem);
          }
        }

        .navbar-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .page-title {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: bold;
          font-size: 1.3rem;
          margin: 0;
          letter-spacing: -0.5px;
          line-height: 1.2;
        }

        @media (min-width: 576px) {
          .page-title {
            font-size: 1.75rem;
          }
        }

        .navbar-subtitle {
          font-size: 0.78rem;
          color: #94a3b8;
          margin-top: 2px;
        }

        @media (min-width: 576px) {
          .navbar-subtitle {
            font-size: 0.875rem;
          }
        }

        /* ─── STAT CARDS ─── */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        @media (min-width: 576px) {
          .stats-grid {
            gap: 1rem;
          }
        }

        @media (min-width: 992px) {
          .stats-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (min-width: 1400px) {
          .stats-grid {
            grid-template-columns: repeat(6, 1fr);
          }
        }

        .stat-card {
          background: rgba(30, 41, 59, 0.5);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 0.875rem;
          padding: 1rem;
          transition: all 0.3s;
          color: #fff;
        }

        @media (min-width: 768px) {
          .stat-card {
            padding: 1.5rem;
          }
        }

        .stat-card:hover {
          box-shadow: 0 10px 40px rgba(6, 182, 212, 0.15);
          transform: translateY(-4px);
        }

        .stat-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 0.75rem;
        }

        .stat-icon {
          width: 44px;
          height: 44px;
          border-radius: 0.625rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
          flex-shrink: 0;
        }

        @media (min-width: 768px) {
          .stat-icon {
            width: 56px;
            height: 56px;
            font-size: 1.7rem;
          }
        }

        .stat-label {
          color: #94a3b8;
          font-size: 0.75rem;
          font-weight: 500;
          margin: 0 0 0.25rem 0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        @media (min-width: 576px) {
          .stat-label {
            font-size: 0.82rem;
          }
        }

        .stat-value {
          color: #fff;
          font-size: 1.4rem;
          font-weight: 700;
          margin: 0;
          line-height: 1.2;
          word-break: break-all;
        }

        @media (min-width: 576px) {
          .stat-value {
            font-size: 1.75rem;
          }
        }

        /* ─── TABLE CARD ─── */
        .table-card {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1rem;
          width: 100%;
          overflow: hidden;
        }

        @media (min-width: 768px) {
          .table-card {
            padding: 1.5rem;
          }
        }

        .table-title {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: bold;
          font-size: 1rem;
          margin-bottom: 1rem;
        }

        @media (min-width: 576px) {
          .table-title {
            font-size: 1.1rem;
            margin-bottom: 1.25rem;
          }
        }

        /* ─── TABLE ─── */
        .table-responsive {
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          border-radius: 0.5rem;
        }

        .table {
          color: #fff;
          margin-bottom: 0;
          font-size: 0.82rem;
          background: transparent !important;
          min-width: 540px; /* prevents columns from collapsing too much */
        }

        @media (min-width: 768px) {
          .table {
            font-size: 0.95rem;
            min-width: unset;
          }
        }

        .table thead th {
          background: rgba(30, 41, 59, 0.95) !important;
          border-bottom: 2px solid rgba(6, 182, 212, 0.3) !important;
          color: #06b6d4 !important;
          font-weight: 700 !important;
          border-top: none !important;
          font-size: 0.72rem;
          letter-spacing: 0.5px;
          white-space: nowrap;
          padding: 0.7rem 0.75rem !important;
          text-transform: uppercase;
        }

        @media (min-width: 768px) {
          .table thead th {
            font-size: 0.85rem;
            padding: 1rem !important;
          }
        }

        .table tbody {
          background: transparent !important;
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

        .table tbody td {
          border: none !important;
          padding: 0.7rem 0.75rem !important;
          word-break: break-word;
          color: #e2e8f0 !important;
          background: transparent !important;
          white-space: nowrap;
        }

        @media (min-width: 768px) {
          .table tbody td {
            padding: 1rem !important;
            white-space: normal;
          }
        }

        .table tbody tr:nth-child(even) {
          background: rgba(15, 23, 42, 0.6) !important;
        }

        .table tbody tr:nth-child(even) td {
          background: transparent !important;
        }

        .table tbody tr:nth-child(even):hover {
          background: rgba(30, 41, 59, 0.95) !important;
        }

        .product-sku {
          color: var(--electric-cyan);
          font-family: 'Courier New', monospace;
          font-weight: 600;
          font-size: 0.78rem;
        }

        /* ─── MISC ─── */
        .loading-spinner {
          text-align: center;
          padding: 3rem 1rem;
          color: var(--electric-cyan);
          font-size: 1.1rem;
        }

        .refresh-btn {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          border: none;
          color: white;
          padding: 0.45rem 1rem;
          border-radius: 0.5rem;
          font-weight: 600;
          transition: all 0.3s;
          cursor: pointer;
          font-size: 0.82rem;
          white-space: nowrap;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }

        @media (min-width: 576px) {
          .refresh-btn {
            padding: 0.5rem 1.5rem;
            font-size: 0.95rem;
          }
        }

        .refresh-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(6, 182, 212, 0.3);
        }

        .refresh-btn:active {
          transform: translateY(0);
        }

        .badge {
          font-size: 0.7rem !important;
        }

        @media (min-width: 576px) {
          .badge {
            font-size: 0.8rem !important;
          }
        }
      `}</style>

      <div className="dashboard-container">
        {/* Navbar */}
        <div className="top-navbar">
          <div className="navbar-inner">
            <div>
              <h1 className="page-title">Dashboard Overview</h1>
              <p className="navbar-subtitle">Welcome back, Admin! 👋</p>
            </div>
            <button className="refresh-btn" onClick={fetchDashboardData}>
              🔄 Refresh
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading-spinner">⏳ Loading dashboard data...</div>
        ) : (
          <>
            {/* Stat Cards */}
            <div className="stats-grid">
              {statCards.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-card-header">
                    <div className="stat-icon" style={{ background: stat.gradient }}>
                      {stat.icon}
                    </div>
                    <span
                      className={`badge ${stat.change.startsWith('+') ? 'bg-success' : 'bg-danger'}`}
                      style={{ color: 'white', fontWeight: 'bold' }}
                    >
                      {stat.change}
                    </span>
                  </div>
                  <p className="stat-label">{stat.title}</p>
                  <h2 className="stat-value">{stat.value}</h2>
                </div>
              ))}
            </div>

            {/* Recent Products Table */}
            <div className="table-card">
              <h5 className="table-title">Recent Products</h5>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>SKU</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentProducts.map((product) => (
                      <tr key={product.id}>
                        <td className="fw-bold">{product.name}</td>
                        <td className="product-sku">{product.sku}</td>
                        <td>
                          <span className="badge bg-secondary">{product.category_name}</span>
                        </td>
                        <td className="fw-bold">₹{product.price}</td>
                        <td>{product.stock}</td>
                        <td>
                          <span
                            className={`badge bg-${
                              product.status === 'In Stock'
                                ? 'success'
                                : product.status === 'Low Stock'
                                ? 'warning'
                                : 'danger'
                            }`}
                          >
                            {product.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default DynamicDashboard;