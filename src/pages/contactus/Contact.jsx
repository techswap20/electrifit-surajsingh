import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });

  const [contactData, setContactData] = useState({
    title: 'Contact Us',
    description: 'Get in touch with our team',
    phone: '+91 98765 43210',
    email: 'support@electrifit.com',
    address: 'Main Market, Lormi, Chhattisgarh, India - 495115',
    hours: 'Mon - Sat: 10 AM - 8 PM\nSunday: Closed'
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchContactData();
    injectStyles();
  }, []);

  const injectStyles = () => {
    if (document.getElementById('contact-responsive-styles')) return;
    const style = document.createElement('style');
    style.id = 'contact-responsive-styles';
    style.textContent = `
      .contact-grid {
        display: grid;
        grid-template-columns: 1fr 1.2fr;
        gap: 3rem;
        margin-bottom: 4rem;
      }

      .contact-form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
        margin-bottom: 1.5rem;
      }

      .contact-hero h1 {
        font-size: 3.5rem;
      }

      @media (max-width: 1024px) {
        .contact-grid {
          grid-template-columns: 1fr;
          gap: 2rem;
        }
      }

      @media (max-width: 768px) {
        .contact-hero h1 {
          font-size: 2.2rem !important;
        }
        .contact-hero p {
          font-size: 1rem !important;
        }
        .contact-form-panel {
          padding: 1.5rem !important;
        }
        .contact-form-panel h2 {
          font-size: 1.5rem !important;
          margin-bottom: 1.5rem !important;
        }
        .contact-card {
          padding: 1.5rem !important;
          margin-bottom: 1rem !important;
        }
        .contact-cards-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
      }

      @media (max-width: 540px) {
        .contact-form-grid {
          grid-template-columns: 1fr !important;
        }
        .contact-cards-row {
          grid-template-columns: 1fr !important;
        }
        .contact-hero h1 {
          font-size: 1.8rem !important;
        }
        .contact-map-title {
          font-size: 1.25rem !important;
        }
      }

      .contact-card {
        transition: all 0.3s ease;
        cursor: pointer;
      }
      .contact-card:hover {
        box-shadow: 0 12px 40px rgba(31, 58, 135, 0.1) !important;
        transform: translateY(-4px);
      }
      @media (max-width: 480px) {
        .contact-card:hover {
          transform: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  };

  const fetchContactData = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/pages.php`);
      const data = await response.json();
      if (data.success && data.data.contact) {
        try {
          const parsedContact = JSON.parse(data.data.contact);
          setContactData(parsedContact);
        } catch (e) {
          console.warn('Contact data is not JSON, using defaults');
        }
      }
    } catch (error) {
      console.error('Error fetching contact data:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
    color: '#0f172a',
    fontFamily: 'inherit',
    background: 'white'
  };

  const labelStyle = {
    display: 'block',
    color: '#0f172a',
    fontWeight: '700',
    marginBottom: '0.6rem',
    fontSize: '0.95rem'
  };

  const iconBoxStyle = {
    width: '50px',
    height: '50px',
    background: 'linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    marginBottom: '1rem',
    flexShrink: 0
  };

  const PhoneIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
  );

  const EmailIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </svg>
  );

  const LocationIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
  );

  const ClockIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );

  const ContactCard = ({ icon, title, primary, secondary }) => (
    <div
      className="contact-card"
      style={{
        background: 'white',
        borderRadius: '12px',
        padding: '1.5rem',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
        border: '1px solid #e2e8f0',
        marginBottom:'20px'
      }}
    >
      <div style={iconBoxStyle}>{icon}</div>
      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.4rem', margin: '0 0 0.4rem 0' }}>
        {title}
      </h3>
      <p style={{ fontSize: '1rem', color: '#1f3a87', fontWeight: '600', margin: '0.3rem 0' }}>{primary}</p>
      <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>{secondary}</p>
    </div>
  );

  return (
    <div style={{ background: '#f0f4f9', minHeight: '100vh', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

        {/* Hero */}
        <div className="contact-hero" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-block',
            padding: '0.6rem 1.2rem',
            background: 'rgba(11, 160, 205, 0.1)',
            borderRadius: '50px',
            marginBottom: '1rem'
          }}>
            <span style={{ color: '#0ba0cd', fontWeight: '700', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              {contactData.title}
            </span>
          </div>
          <h1 style={{
            fontWeight: '900',
            color: '#0f172a',
            marginBottom: '1rem',
            lineHeight: '1.2',
            margin: '0 0 1rem 0'
          }}>
            We're Here to Help
          </h1>
          <p style={{ color: '#64748b', maxWidth: '600px', margin: '0 auto' }}>
            {contactData.description}
          </p>
        </div>

        {/* Main Grid */}
        <div className="contact-grid">

          {/* Left - Info Cards */}
          <div>
            <div className="contact-cards-row">
              <ContactCard
                icon={<PhoneIcon />}
                title="Phone"
                primary={contactData.phone}
                secondary={contactData.hours ? contactData.hours.split('\n')[0] : 'Mon-Sat, 10 AM - 8 PM'}
              />
              <ContactCard
                icon={<EmailIcon />}
                title="Email"
                primary={contactData.email}
                secondary="Response within 24 hours"
              />
              <ContactCard
                icon={<LocationIcon />}
                title="Location"
                primary={contactData.address ? contactData.address.split(',')[0] : 'Main Market, Lormi'}
                secondary={contactData.address ? contactData.address.split(',').slice(1).join(',').trim() : 'Chhattisgarh, India - 495115'}
              />
              <div
                className="contact-card"
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div style={iconBoxStyle}><ClockIcon /></div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0f172a', margin: '0 0 0.5rem 0' }}>
                  Business Hours
                </h3>
                <div style={{ color: '#1f3a87', fontWeight: '600' }}>
                  {contactData.hours
                    ? contactData.hours.split('\n').map((h, i) => (
                        <p key={i} style={{ margin: '0.3rem 0', fontSize: '0.95rem' }}>{h}</p>
                      ))
                    : (
                      <>
                        <p style={{ margin: '0.3rem 0', fontSize: '0.95rem' }}>Mon - Sat: 10 AM - 8 PM</p>
                        <p style={{ margin: '0.3rem 0', fontSize: '0.95rem' }}>Sunday: Closed</p>
                      </>
                    )
                  }
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div
            className="contact-form-panel"
            style={{
              background: 'white',
              borderRadius: '12px',
              padding: '2.5rem',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
              border: '1px solid #e2e8f0'
            }}
          >
            <h2 style={{ fontWeight: '800', color: '#0f172a', marginBottom: '2rem', margin: '0 0 2rem 0' }}>
              Send us a Message
            </h2>

            {submitted && (
              <div style={{
                background: '#dcfce7',
                color: '#166534',
                padding: '1rem 1.2rem',
                borderRadius: '10px',
                marginBottom: '1.5rem',
                border: '2px solid #86efac',
                fontWeight: '600',
                fontSize: '0.95rem'
              }}>
                ✓ Message sent successfully! We'll get back to you within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div style={{ marginBottom: '1.2rem' }}>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = '#0ba0cd'; e.target.style.boxShadow = '0 0 0 3px rgba(11, 160, 205, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                />
              </div>

              {/* Phone + Email */}
              <div className="contact-form-grid">
                <div>
                  <label style={labelStyle}>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = '#0ba0cd'; e.target.style.boxShadow = '0 0 0 3px rgba(11, 160, 205, 0.1)'; }}
                    onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = '#0ba0cd'; e.target.style.boxShadow = '0 0 0 3px rgba(11, 160, 205, 0.1)'; }}
                    onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
              </div>

              {/* Subject */}
              <div style={{ marginBottom: '1.2rem' }}>
                <label style={labelStyle}>Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  style={{ ...inputStyle, cursor: 'pointer' }}
                  onFocus={(e) => { e.target.style.borderColor = '#0ba0cd'; e.target.style.boxShadow = '0 0 0 3px rgba(11, 160, 205, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                >
                  <option value="">Select subject...</option>
                  <option value="product-inquiry">Product Inquiry</option>
                  <option value="bulk-order">Bulk Order</option>
                  <option value="technical-support">Technical Support</option>
                  <option value="complaint">Complaint</option>
                  <option value="partnership">Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={labelStyle}>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  rows={5}
                  required
                  style={{ ...inputStyle, resize: 'vertical' }}
                  onFocus={(e) => { e.target.style.borderColor = '#0ba0cd'; e.target.style.boxShadow = '0 0 0 3px rgba(11, 160, 205, 0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '14px 24px',
                  background: 'linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '700',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  letterSpacing: '0.5px'
                }}
                onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 8px 25px rgba(31, 58, 135, 0.4)'; }}
                onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}
              >
                Send Message
              </button>
            </form>

            <p style={{
              textAlign: 'center',
              color: '#64748b',
              fontSize: '0.82rem',
              marginTop: '1.2rem',
              fontStyle: 'italic'
            }}>
              We respect your privacy. Your information is secure and will not be shared.
            </p>
          </div>
        </div>

        {/* Map */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
          overflow: 'hidden',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{
            padding: '1.5rem 2rem',
            borderBottom: '1px solid #e2e8f0',
            background: 'linear-gradient(135deg, #f8fafc 0%, #f0f4f9 100%)'
          }}>
            <h2 className="contact-map-title" style={{ fontWeight: '800', color: '#0f172a', margin: 0 }}>
              Find Us On Map
            </h2>
          </div>
          <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.123456789!2d81.703!3d22.170!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDEwJzEyLjAiTiA4McKwNDInMTEuMCJF!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Shop Location"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;