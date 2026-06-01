import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5">
      <style>{`
        .footer-link {
          text-decoration: none;
          color: #e0e0e0;
          transition: all 0.3s ease;
        }
        .footer-link:hover {
          color: var(--secondary);
          padding-left: 5px;
        }
        .social-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .social-icon:hover {
          background: var(--primary);
          transform: translateY(-3px);
        }
        .footer-title {
          color: white;
          font-weight: 700;
          margin-bottom: 15px;
          font-size: 16px;
        }
        .divider {
          border-color: rgba(255,255,255,0.1);
        }
        .contact-item {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
          color: #e0e0e0;
        }
      `}</style>

      <div className="container">
        <div className="row g-4 mb-4">
          {/* Company Info */}
          <div className="col-12 col-sm-6 col-md-3">
            <h5 className="footer-title">ABOUT COMPANY</h5>
            <p className="text-white small">
              Premium electronics and accessories at the best prices. Your trusted source for quality products and exceptional customer service since 2020.
            </p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <div className="social-icon"><Facebook size={18} /></div>
              <div className="social-icon"><Twitter size={18} /></div>
              <div className="social-icon"><Instagram size={18} /></div>
              <div className="social-icon"><Linkedin size={18} /></div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-12 col-sm-6 col-md-3">
            <h5 className="footer-title">QUICK LINKS</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/about" className="footer-link">About Us</Link></li>
              <li className="mb-2"><Link to="/shop" className="footer-link">Shop</Link></li>
              <li className="mb-2"><Link to="/contactus" className="footer-link">Contact Us</Link></li>
              <li className="mb-2"><Link to="/faq" className="footer-link">FAQ</Link></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="col-12 col-sm-6 col-md-3">
            <h5 className="footer-title">POLICIES</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/terms" className="footer-link">Terms & Conditions</Link></li>
              <li className="mb-2"><Link to="/privacy" className="footer-link">Privacy Policy</Link></li>
              <li className="mb-2"><a href="#" className="footer-link">Return Policy</a></li>
              <li className="mb-2"><a href="#" className="footer-link">Shipping Info</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-12 col-sm-6 col-md-3">
            <h5 className="footer-title">CONTACT US</h5>
            <div className="contact-item">
              <Phone size={16} />
              <span>1-800-ELECTRONICS</span>
            </div>
            <div className="contact-item">
              <Mail size={16} />
              <span>support@electronics.com</span>
            </div>
            <div className="contact-item">
              <MapPin size={16} />
              <span>123 Tech Street, Innovation City</span>
            </div>
          </div>
        </div>

        <hr className="divider my-4" />

        {/* Newsletter Section */}
        <div style={{
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          padding: '30px',
          borderRadius: '12px',
          marginBottom: '30px',
          textAlign: 'center'
        }}>
          <h5 style={{ marginBottom: '15px' }}>Subscribe to Our Newsletter</h5>
          <p style={{ marginBottom: '20px', opacity: 0.9 }}>Get exclusive deals and updates delivered to your inbox</p>
          <div style={{ display: 'flex', gap: '10px', maxWidth: '400px', margin: '0 auto' }}>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                flex: 1,
                padding: '10px 15px',
                border: 'none',
                borderRadius: '6px',
                outline: 'none'
              }}
            />
            <button style={{
              padding: '10px 20px',
              backgroundColor: 'white',
              color: 'var(--primary)',
              border: 'none',
              borderRadius: '6px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="text-white small mb-0">
              © 2026 Electronics Store. All Rights Reserved | Made with care by Your Team
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="text-white small mb-0">
              Secure Shopping | Free Shipping Over $50 | 30-Day Returns
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;