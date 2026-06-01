import React, { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaBoxOpen,
  FaUsers,
  FaShoppingCart,
  FaCog,
  FaSignOutAlt,
  FaTag,
  FaTruck,
  FaCreditCard,
  FaEnvelope,
  FaPalette,
  FaBars,
  FaTimes,
  FaImages
} from 'react-icons/fa';

const Sidebar = ({ collapsed }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const overlayRef = useRef(null);

  // Close on route change (mobile)
  const handleNavClick = () => {
    setMobileOpen(false);
  };

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const menuItems = [
    { id: 'dashboard',       icon: <FaTachometerAlt />, label: 'Dashboard',       path: '/admin/dashboard' },
    { id: 'frontend-editor', icon: <FaPalette />,       label: 'Frontend Editor', path: '/admin/frontend-editor' },
    { id: 'sliders',         icon: <FaImages />,        label: 'Sliders',         path: '/admin/sliders' },
    { id: 'products',        icon: <FaBoxOpen />,       label: 'Products',        path: '/admin/products' },
    { id: 'categories',      icon: <FaTag />,           label: 'Categories',      path: '/admin/categories' },
    { id: 'brands',          icon: <FaTag />,           label: 'Brands',          path: '/admin/brands' },
    { id: 'coupons',         icon: <FaTag />,           label: 'Coupons',         path: '/admin/coupons' },
    { id: 'shipping',        icon: <FaTruck />,         label: 'Shipping',        path: '/admin/shipping' },
    { id: 'payments',        icon: <FaCreditCard />,    label: 'Payments',        path: '/admin/payments' },
    { id: 'users',           icon: <FaUsers />,         label: 'Users',           path: '/admin/users' },
    { id: 'orders',          icon: <FaShoppingCart />,  label: 'Orders',          path: '/admin/orders' },
  ];

  const SidebarContent = () => (
    <>
      {/* Brand */}
      <div className="sidebar-brand">
        <span className="brand-icon">⚡</span>
        {!collapsed && <span className="brand-text">ElectriFit</span>}
      </div>

      {/* Mobile close button */}
      <button className="mobile-close-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu">
        <FaTimes />
      </button>

      {/* Nav items */}
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <NavLink
            key={item.id}
            to={item.path}
            onClick={handleNavClick}
            className={({ isActive }) =>
              `nav-link-custom ${isActive ? 'active' : ''}`
            }
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="sidebar-footer">
        <NavLink
          to="/admin"
          className="nav-link-custom logout-btn"
          onClick={() => {
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminUser');
            handleNavClick();
          }}
        >
          <span className="nav-icon"><FaSignOutAlt /></span>
          <span className="nav-label">Logout</span>
        </NavLink>
      </div>
    </>
  );

  return (
    <>
      <style>{`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --border-glow: rgba(6, 182, 212, 0.2);
          --sidebar-collapsed-w: 72px;
          --sidebar-expanded-w: 250px;
          --mobile-topbar-h: 56px;
        }

        /* ─── DESKTOP SIDEBAR ─── */
        .sidebar {
          background: rgba(15, 23, 42, 0.92);
          backdrop-filter: blur(20px);
          border-right: 1px solid var(--border-glow);
          min-height: 100vh;
          position: fixed;
          width: ${collapsed ? 'var(--sidebar-collapsed-w)' : 'var(--sidebar-expanded-w)'};
          transition: width 0.3s ease;
          z-index: 1000;
          left: 0;
          top: 0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        /* ─── MOBILE TOPBAR ─── */
        .mobile-topbar {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--mobile-topbar-h);
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-glow);
          z-index: 1100;
          align-items: center;
          justify-content: space-between;
          padding: 0 1rem;
        }

        .mobile-brand {
          font-size: 1.3rem;
          font-weight: bold;
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .hamburger-btn {
          background: none;
          border: 1px solid var(--border-glow);
          border-radius: 0.5rem;
          color: var(--electric-cyan);
          padding: 0.45rem 0.6rem;
          cursor: pointer;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }

        .hamburger-btn:hover,
        .hamburger-btn:active {
          background: rgba(6, 182, 212, 0.15);
        }

        /* ─── MOBILE OVERLAY ─── */
        .mobile-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 1099;
          backdrop-filter: blur(2px);
          transition: opacity 0.3s;
        }

        /* ─── MOBILE DRAWER ─── */
        .mobile-drawer {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 260px;
          background: rgba(15, 23, 42, 0.97);
          border-right: 1px solid var(--border-glow);
          z-index: 1100;
          flex-direction: column;
          transform: translateX(-100%);
          transition: transform 0.3s ease;
          overflow-y: auto;
          overflow-x: hidden;
        }

        .mobile-drawer.open {
          transform: translateX(0);
        }

        /* ─── BRAND ─── */
        .sidebar-brand {
          padding: 1.4rem 1.25rem;
          font-size: 1.4rem;
          font-weight: bold;
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
          white-space: nowrap;
          border-bottom: 1px solid var(--border-glow);
        }

        .brand-icon { flex-shrink: 0; }

        .brand-text {
          opacity: ${collapsed ? '0' : '1'};
          width: ${collapsed ? '0' : 'auto'};
          overflow: hidden;
          transition: opacity 0.2s, width 0.3s;
        }

        /* ─── MOBILE CLOSE BUTTON ─── */
        .mobile-close-btn {
          display: none;
          position: absolute;
          top: 0.9rem;
          right: 0.9rem;
          background: none;
          border: 1px solid var(--border-glow);
          border-radius: 0.4rem;
          color: #94a3b8;
          padding: 0.3rem 0.5rem;
          cursor: pointer;
          font-size: 0.95rem;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }

        /* ─── NAV ─── */
        .sidebar-nav {
          flex: 1;
          padding: 0.75rem 0;
          overflow-y: auto;
          overflow-x: hidden;
        }

        .nav-link-custom {
          color: #94a3b8;
          border-radius: 0.5rem;
          padding: 0.72rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin: 0.2rem 0.65rem;
          text-decoration: none;
          transition: all 0.25s;
          white-space: nowrap;
          overflow: hidden;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }

        .nav-link-custom:hover {
          background: rgba(6, 182, 212, 0.1);
          color: var(--electric-cyan);
        }

        .nav-link-custom.active {
          background: linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(59, 130, 246, 0.2));
          color: var(--electric-cyan);
          box-shadow: 0 4px 15px rgba(6, 182, 212, 0.15);
        }

        .nav-icon {
          font-size: 1.1rem;
          flex-shrink: 0;
          display: flex;
          align-items: center;
        }

        .nav-label {
          font-size: 0.9rem;
          font-weight: 500;
          opacity: ${collapsed ? '0' : '1'};
          transition: opacity 0.2s;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* ─── FOOTER / LOGOUT ─── */
        .sidebar-footer {
          padding: 0.75rem 0;
          border-top: 1px solid var(--border-glow);
          flex-shrink: 0;
        }

        .logout-btn {
          color: #ef4444 !important;
        }

        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.1) !important;
          color: #ef4444 !important;
        }

        /* ─── TOOLTIP for collapsed desktop ─── */
        .sidebar .nav-link-custom {
          position: relative;
        }

        .sidebar .nav-link-custom:hover::after {
          content: attr(data-label);
          display: ${collapsed ? 'block' : 'none'};
          position: absolute;
          left: calc(100% + 12px);
          top: 50%;
          transform: translateY(-50%);
          background: rgba(30, 41, 59, 0.98);
          color: var(--electric-cyan);
          padding: 0.3rem 0.7rem;
          border-radius: 0.4rem;
          font-size: 0.82rem;
          white-space: nowrap;
          border: 1px solid var(--border-glow);
          pointer-events: none;
          z-index: 9999;
        }

        /* ─── RESPONSIVE ─── */
        @media (max-width: 768px) {
          /* Hide desktop sidebar entirely */
          .sidebar {
            display: none;
          }

          /* Show mobile topbar */
          .mobile-topbar {
            display: flex;
          }

          /* Show overlay and drawer */
          .mobile-overlay {
            display: block;
          }

          .mobile-drawer {
            display: flex;
          }

          /* Show close btn inside drawer */
          .mobile-drawer .mobile-close-btn {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          /* Inside drawer always show labels */
          .mobile-drawer .brand-text {
            opacity: 1;
            width: auto;
          }

          .mobile-drawer .nav-label {
            opacity: 1;
          }

          /* Drawer brand padding adjustment (space for close btn) */
          .mobile-drawer .sidebar-brand {
            padding-right: 3rem;
          }
        }
      `}</style>

      {/* ── MOBILE TOPBAR ── */}
      <div className="mobile-topbar">
        <div className="mobile-brand">
          <span>⚡</span>
          <span>ElectriFit</span>
        </div>
        <button
          className="hamburger-btn"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <FaBars />
        </button>
      </div>

      {/* ── MOBILE OVERLAY ── */}
      {mobileOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── MOBILE DRAWER ── */}
      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`} role="navigation">
        <SidebarContent />
      </div>

      {/* ── DESKTOP SIDEBAR ── */}
      <div className="sidebar" role="navigation">
        <SidebarContent />
      </div>
    </>
  );
};

export default Sidebar;