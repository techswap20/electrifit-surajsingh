import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';

// Normal layout components
import Header from './layout/header/Header';
import Footer from './layout/footer/Footer';

// Pages
import Home from './pages/home/Home';
import ProductDetail from './pages/productdetail/ProductDetail';
import Shop from './pages/shop/Shop';
import Cart from './components/Cart';
import Checkout from './components/Checkout';  // ✅ NEW
import MyOder from './components/MyOder';
import OrderHistory from './components/OrderHistory';  // ✅ NEW
import Categories from './pages/categories/Categories';
import Contact from './pages/contactus/Contact';
import SearchResults from './pages/searchresults/SearchResults';
import About from './pages/about/About';
import Terms from './pages/terms/Terms';
import Privacy from './pages/privacy/Privacy';
import FAQ from './pages/faq/FAQ';
import Favorites from './pages/favorites/Favorites';

// Admin / Dashboard
import AdminLayout from './admin/layout/AdminLayout';
import AdminLogin from './admin/login/AdminLogin';
import Dashboard from './admin/dashboard/Dashboard';
import ProductManagement from './admin/products/ProductMangement';
import OrderList from './admin/orderlist/OrderList';
import User from './admin/user/User'
import Category from './admin/categories/Category'
import CouponManagement from './admin/coupons/Coupons';
import ShippingManagement from './admin/shipping/Shipping';
import PaymentsManagement from './admin/payments/Payments';
import EmailTemplates from './admin/emails/Emails';
import FrontendEditor from './admin/frontend-editor/FrontendEditor';
import AdminBrands from './admin/brands/Brands';
import SliderManagement from './admin/sliders/SliderManagement';

// Pages
import BrandsPage from './pages/brands/Brands';

// Modals & components
import CartModal from './components/CartModal';
import ProfileModal from './components/ProfileModal';
import Register from './layout/Register';
import Login from './layout/Login';

// ----------------------
// Scroll to top on route change
const ScrollToTop = () => {
  const location = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  
  return null;
};

// Normal Layout (Header + Footer)
const MainLayout = ({ children, ...props }) => (
  <>
    <Header {...props} />
    <main>{children}</main>
    <Footer />
  </>
);

const App = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showCartModal, setShowCartModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (product) => {
    // ✅ Removed login check - add directly to cart
    // Login check will happen at Checkout

    // Load existing cart from localStorage
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');

    // Check if product already exists
    const existingIndex = existingCart.findIndex(item => item.product_id === product.id);

    if (existingIndex >= 0) {
      existingCart[existingIndex].quantity += 1;
    } else {
      existingCart.push({
        product_id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
        sku: product.sku
      });
    }

    localStorage.setItem('cart', JSON.stringify(existingCart));
    setCartItems(existingCart);

    alert('✅ Product added to cart!');
  };

  const removeFromCart = (index) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    setCartItems(cart);
  };

  // Common object for passing props to Header
  const headerProps = {
    onProfileClick: () => setShowProfileModal(true),
    onSearch: (query) => setSearchQuery(query),
    cartCount: JSON.parse(localStorage.getItem('cart') || '[]').length,
  };

  // For BrowserRouter - set basename to match the Vite base path
  const appBasePath = '/electrifit/';

  return (
    <Router basename={appBasePath}>
      <ScrollToTop />
      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: '#25d366',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '32px',
          textDecoration: 'none',
          boxShadow: '0 8px 25px rgba(37, 211, 102, 0.3)',
          zIndex: 999,
          transition: 'all 0.3s ease',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'scale(1.15)';
          e.target.style.boxShadow = '0 12px 35px rgba(37, 211, 102, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'scale(1)';
          e.target.style.boxShadow = '0 8px 25px rgba(37, 211, 102, 0.3)';
        }}
        title="Chat with us on WhatsApp"
      >
        💬
      </a>

      {/* Modals (poore app pe rahega) */}
      {showCartModal && (
        <CartModal
          items={cartItems}
          onClose={() => setShowCartModal(false)}
          onRemoveItem={removeFromCart}
        />
      )}

      {showProfileModal && (
        <ProfileModal onClose={() => setShowProfileModal(false)} />
      )}

      <Routes>
        {/* Normal user routes → Header + Footer */}
        <Route
          element={
            <MainLayout {...headerProps}>
              <Outlet />
            </MainLayout>
          }
        >
          <Route path="/" element={<Home onAddToCart={addToCart} />} />

          {/* ✅ Product Detail - Dynamic Routes (ID or SEO-friendly URL) */}
          <Route path="/product/:id" element={<ProductDetail onAddToCart={addToCart} />} />

          {/* Static route bhi rakh lo */}
          <Route path="/productdetail" element={<ProductDetail onAddToCart={addToCart} />} />

          {/* ✅ NEW - Cart, Checkout, Orders */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/my-orders" element={<MyOder />} />
          <Route path="/orderhistory" element={<OrderHistory />} />

          {/* Other Pages */}
          <Route path="/shop" element={<Shop onAddToCart={addToCart} />} />
          <Route path="/brands/:slug" element={<BrandsPage onAddToCart={addToCart} />} />
          <Route path="/categories/:slug" element={<Categories />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/contactus" element={<Contact />} />
          <Route path="/search" element={<SearchResults query={searchQuery} onAddToCart={addToCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login/>} />
        </Route>

        {/* Admin Routes */}
        {/* Admin login paths */}
        <Route path="/manage" element={<Navigate to="/admin/login" replace />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* All other admin routes with sidebar layout */}
        <Route
          path="/admin/*"
          element={
            <AdminLayout>
              <Outlet />
            </AdminLayout>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="frontend-editor" element={<FrontendEditor />} />
          <Route path="sliders" element={<SliderManagement />} />
          <Route path="products" element={<ProductManagement />} />
          <Route path="categories" element={<Category />} />
          <Route path="orders" element={<OrderList />} />
          <Route path="users" element={<User />} />
          <Route path="coupons" element={<CouponManagement />} />
          <Route path="shipping" element={<ShippingManagement />} />
          <Route path="payments" element={<PaymentsManagement />} />
          <Route path="emails" element={<EmailTemplates />} />
          <Route path="brands" element={<AdminBrands />} />
        </Route>

        {/* Legacy routes (redirect to new admin routes) - DEPRECATED */}
        <Route path="/backend" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<ProductManagement />} />
        <Route path="/coupons" element={<CouponManagement />} />
        <Route path="/shipping" element={<ShippingManagement />} />
        <Route path="/payments" element={<PaymentsManagement />} />
        <Route path="/emails" element={<EmailTemplates />} />
        <Route path="/orders" element={<OrderList />} />
        <Route path="/user" element ={<User/>}/>
        <Route path='/category' element={<Category/>}/>

        {/* Optional: 404 page */}
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </Router>
  );
};

export default App;
