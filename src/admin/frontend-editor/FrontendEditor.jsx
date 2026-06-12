import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';

const FrontendEditor = () => {
  const [expandedAccordion, setExpandedAccordion] = useState('home');
  const [pages, setPages] = useState({ about: '', terms: '', privacy: '', faq: '', contact: '' });
  const [aboutData, setAboutData] = useState({ title: 'About ElectriFit', description: '', mission: '', vision: '', image: '', team: [] });
  const [faqData, setFaqData] = useState({ title: 'Frequently Asked Questions', description: 'Common questions and answers about our products and services', faqs: [] });
  const [newFaqItem, setNewFaqItem] = useState({ question: '', answer: '' });
  const [editingFaqIndex, setEditingFaqIndex] = useState(null);
  const [editingFaqItem, setEditingFaqItem] = useState({ question: '', answer: '' });
  const [termsData, setTermsData] = useState({ title: 'Terms & Conditions', content: '' });
  const [privacyData, setPrivacyData] = useState({ title: 'Privacy Policy', content: '' });
  const [contactData, setContactData] = useState({ title: 'Contact Us', description: 'Get in touch with our team', phone: '', email: '', address: '', hours: '' });
  const [newTeamMember, setNewTeamMember] = useState({ name: '', role: '', icon: '', image: '' });
  const [editingTeamIndex, setEditingTeamIndex] = useState(null);
  const [editingTeamMember, setEditingTeamMember] = useState({ name: '', role: '', icon: '', image: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [selectedFeaturedProducts, setSelectedFeaturedProducts] = useState([]);

  const parseJsonResponse = async (response) => {
    const text = await response.text();
    if (!text.trim()) {
      throw new Error('Empty server response');
    }
    try {
      return JSON.parse(text);
    } catch (error) {
      throw new Error(`Invalid JSON response: ${error.message} - ${text}`);
    }
  };

  // ── Brands State ────────────────────────────────────────────────────────────
  const [brands, setBrands] = useState([]);
  const [editingBrand, setEditingBrand] = useState(null);
  const [newBrand, setNewBrand] = useState({ name: '', slug: '', logo: '', description: '', is_featured: 1, sort_order: 0 });

  // ── Banners State ────────────────────────────────────────────────────────────
  const [banners, setBanners] = useState([]);
  const [editingBanner, setEditingBanner] = useState(null);
  const [newBanner, setNewBanner] = useState({
    title: '', subtitle: '', tag_line: '', badge_text: '', button_text: 'Shop Now',
    button_link: '/shop', image: '', bg_color: '#1e293b', text_color: '#ffffff',
    accent_color: '#06b6d4', position: 'middle', banner_type: 'promotional', is_active: 1, sort_order: 0
  });

  useEffect(() => {
    fetchFeaturedProducts();
    fetchPages();
    fetchBrands();
    fetchBanners();
  }, []);

  // ── Fetch Functions ──────────────────────────────────────────────────────────
  const fetchFeaturedProducts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products.php?featured=true&limit=10`);
      const data = await parseJsonResponse(response);
      if (data.success) {
        setFeaturedProducts(data.data || []);
        if (data.data?.length > 0) setSelectedFeaturedProducts(data.data.slice(0, 4).map(p => p.id));
      }
    } catch (error) {
      console.error('Error fetching featured products:', error);
    }
  };

  const fetchPages = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/pages.php`);
      const data = await parseJsonResponse(response);
      if (data.success) {
        const serverPages = data.data || {};
        setPages(serverPages);
        try { setAboutData(JSON.parse(serverPages.about)); } catch (e) {}
        try { setFaqData(JSON.parse(serverPages.faq)); } catch (e) {}
        try { setTermsData(JSON.parse(serverPages.terms)); } catch (e) { setTermsData({ title: 'Terms & Conditions', content: serverPages.terms || '' }); }
        try { setPrivacyData(JSON.parse(serverPages.privacy)); } catch (e) { setPrivacyData({ title: 'Privacy Policy', content: serverPages.privacy || '' }); }
        try { setContactData(JSON.parse(serverPages.contact)); } catch (e) {}
      } else {
        setMessage('❌ Error fetching pages: ' + (data.error || 'Unknown error'));
      }
    } catch (error) {
      setMessage('❌ Network error: ' + error.message);
    }
  };

  const fetchBrands = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/brands.php`);
      const data = await parseJsonResponse(response);
      if (data.success) setBrands(data.data || []);
      else setMessage('❌ Error fetching brands: ' + (data.message || 'Unknown error'));
    } catch (error) {
      setMessage('❌ Network error: ' + error.message);
    }
  };

  const fetchBanners = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/Banners.php`);
      const data = await parseJsonResponse(response);
      if (data.success) setBanners(data.data || []);
      else setMessage('❌ Error fetching banners: ' + (data.message || 'Unknown error'));
    } catch (error) {
      setMessage('❌ Network error: ' + error.message);
    }
  };

  const handleImageChange = (e, target = 'brand') => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (target === 'brand') {
        if (editingBrand) setEditingBrand({ ...editingBrand, logo: event.target.result });
        else setNewBrand({ ...newBrand, logo: event.target.result });
      } else if (target === 'banner') {
        if (editingBanner) setEditingBanner({ ...editingBanner, image: event.target.result });
        else setNewBanner({ ...newBanner, image: event.target.result });
      } else if (target === 'about') {
        setAboutData({ ...aboutData, image: event.target.result });
      } else if (target === 'team') {
        setNewTeamMember({ ...newTeamMember, image: event.target.result });
      }
    };
    reader.readAsDataURL(file);
  };

  // ── Brand Handlers ───────────────────────────────────────────────────────────
  const saveBrand = async () => {
    const payload = editingBrand || newBrand;
    if (!payload.name.trim()) { setMessage('❌ Brand name is required'); return; }
    setLoading(true); setMessage('');
    try {
      const method = editingBrand ? 'PUT' : 'POST';
      const response = await fetch(`${API_BASE_URL}/brands.php`, {
        method, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await parseJsonResponse(response);
      if (data.success) {
        setMessage(`✅ Brand ${editingBrand ? 'updated' : 'created'} successfully!`);
        setEditingBrand(null);
        setNewBrand({ name: '', slug: '', logo: '', description: '', is_featured: 1, sort_order: 0 });
        await fetchBrands();
      } else {
        setMessage('❌ Error: ' + (data.message || 'Unknown error'));
      }
    } catch (error) {
      setMessage('❌ Connection error: ' + error.message);
    }
    finally { setLoading(false); }
  };

  const deleteBrand = async (id) => {
    if (!window.confirm('Delete this brand?')) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/brands.php?id=${id}`, { method: 'DELETE' });
      const data = await parseJsonResponse(response);
      if (data.success) {
        setMessage('✅ Brand deleted!');
        await fetchBrands();
      } else {
        setMessage('❌ Error deleting brand: ' + (data.message || 'Unknown error'));
      }
    } catch (error) {
      setMessage('❌ Error deleting brand: ' + error.message);
    }
    finally { setLoading(false); }
  };

  // ── Banner Handlers ──────────────────────────────────────────────────────────
  const saveBanner = async () => {
    const payload = editingBanner || newBanner;
    if (!payload.title.trim()) { setMessage('❌ Banner title is required'); return; }
    setLoading(true); setMessage('');
    try {
      const method = editingBanner ? 'PUT' : 'POST';
      const response = await fetch(`${API_BASE_URL}/banners.php`, {
        method, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await parseJsonResponse(response);
      if (data.success) {
        setMessage(`✅ Banner ${editingBanner ? 'updated' : 'created'} successfully!`);
        setEditingBanner(null);
        setNewBanner({ title: '', subtitle: '', tag_line: '', badge_text: '', button_text: 'Shop Now', button_link: '/shop', image: '', bg_color: '#1e293b', text_color: '#ffffff', accent_color: '#06b6d4', position: 'middle', banner_type: 'promotional', is_active: 1, sort_order: 0 });
        await fetchBanners();
      } else {
        setMessage('❌ Error: ' + (data.message || 'Unknown error'));
      }
    } catch (error) {
      setMessage('❌ Connection error: ' + error.message);
    }
    finally { setLoading(false); }
  };

  const deleteBanner = async (id) => {
    if (!window.confirm('Delete this banner?')) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/Banners.php?id=${id}`, { method: 'DELETE' });
      const data = await parseJsonResponse(response);
      if (data.success) {
        setMessage('✅ Banner deleted!');
        await fetchBanners();
      } else {
        setMessage('❌ Error deleting banner: ' + (data.message || 'Unknown error'));
      }
    } catch (error) {
      setMessage('❌ Error deleting banner: ' + error.message);
    }
    finally { setLoading(false); }
  };

  const toggleBannerActive = async (banner) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/Banners.php`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...banner, is_active: banner.is_active ? 0 : 1 })
      });
      const data = await parseJsonResponse(response);
      if (data.success) {
        await fetchBanners();
        setMessage(`✅ Banner ${banner.is_active ? 'deactivated' : 'activated'}!`);
      } else {
        setMessage('❌ Error: ' + (data.message || 'Unknown error'));
      }
    } catch (error) {
      setMessage('❌ Connection error: ' + error.message);
    }
    finally { setLoading(false); }
  };

  // ── Page Handlers ────────────────────────────────────────────────────────────
  const handleAboutDataChange = (field, value) => setAboutData({ ...aboutData, [field]: value });

  const addTeamMember = () => {
    if (newTeamMember.name && newTeamMember.role) {
      setAboutData({ ...aboutData, team: [...aboutData.team, newTeamMember] });
      setNewTeamMember({ name: '', role: '', icon: '', image: '' });
      setMessage('✅ Team member added!');
    } else setMessage('❌ Please fill in name and role');
  };

  const removeTeamMember = (index) => {
    setAboutData({ ...aboutData, team: aboutData.team.filter((_, i) => i !== index) });
    setMessage('🗑️ Team member removed!');
  };

  const startEditTeamMember = (index) => { setEditingTeamIndex(index); setEditingTeamMember({ ...aboutData.team[index] }); };
  const saveEditTeamMember = () => {
    if (editingTeamMember.name && editingTeamMember.role) {
      const updatedTeam = [...aboutData.team];
      updatedTeam[editingTeamIndex] = editingTeamMember;
      setAboutData({ ...aboutData, team: updatedTeam });
      setEditingTeamIndex(null);
      setEditingTeamMember({ name: '', role: '', icon: '', image: '' });
      setMessage('✅ Team member updated!');
    } else setMessage('❌ Please fill in name and role');
  };
  const cancelEditTeamMember = () => { setEditingTeamIndex(null); setEditingTeamMember({ name: '', role: '', icon: '', image: '' }); };

  const addFaqItem = () => {
    if (newFaqItem.question && newFaqItem.answer) {
      setFaqData({ ...faqData, faqs: [...faqData.faqs, newFaqItem] });
      setNewFaqItem({ question: '', answer: '' });
      setMessage('✅ FAQ item added!');
    } else setMessage('❌ Please fill in question and answer');
  };
  const removeFaqItem = (index) => { setFaqData({ ...faqData, faqs: faqData.faqs.filter((_, i) => i !== index) }); setMessage('🗑️ FAQ item removed!'); };
  const startEditFaqItem = (index) => { setEditingFaqIndex(index); setEditingFaqItem({ ...faqData.faqs[index] }); };
  const saveEditFaqItem = () => {
    if (editingFaqItem.question && editingFaqItem.answer) {
      const updatedFaqs = [...faqData.faqs];
      updatedFaqs[editingFaqIndex] = editingFaqItem;
      setFaqData({ ...faqData, faqs: updatedFaqs });
      setEditingFaqIndex(null);
      setEditingFaqItem({ question: '', answer: '' });
      setMessage('✅ FAQ item updated!');
    } else setMessage('❌ Please fill in question and answer');
  };
  const cancelEditFaqItem = () => { setEditingFaqIndex(null); setEditingFaqItem({ question: '', answer: '' }); };

  const savePage = async (pageType) => {
    setLoading(true); setMessage('');
    try {
      let payload = { page_type: pageType, content: pages[pageType] };
      if (pageType === 'about') payload = { page_type: pageType, about_data: aboutData };
      if (pageType === 'faq') payload = { page_type: pageType, faq_data: faqData };
      if (pageType === 'terms') payload = { page_type: pageType, terms_data: termsData };
      if (pageType === 'privacy') payload = { page_type: pageType, privacy_data: privacyData };
      if (pageType === 'contact') payload = { page_type: pageType, contact_data: contactData };
      const response = await fetch(`${API_BASE_URL}/pages.php`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
      });
      const data = await parseJsonResponse(response);
      if (data.success) {
        setMessage(`✅ ${pageType} page updated!`);
        await fetchPages();
      } else {
        setMessage('❌ Error saving page: ' + (data.error || data.message || 'Unknown error'));
      }
    } catch (error) {
      setMessage('❌ Connection error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const accordionSections = [
    { id: 'banners', label: '📢 Promotional Banners' },
    { id: 'about', label: 'ℹ️ About Page' },
    { id: 'terms', label: '📋 Terms & Conditions' },
    { id: 'privacy', label: '🔒 Privacy Policy' },
    { id: 'faq', label: '❓ FAQ Page' },
    { id: 'contact', label: '📧 Contact Us Page' }
  ];

  const inputStyle = {
    width: '100%', padding: '0.6rem', background: 'rgba(30,41,59,0.8)',
    border: '1px solid rgba(6,182,212,0.2)', borderRadius: '0.4rem',
    color: '#fff', fontSize: '0.9rem', boxSizing: 'border-box', fontFamily: 'inherit'
  };
  const labelStyle = { display: 'block', marginBottom: '0.4rem', color: '#06b6d4', fontWeight: '600', fontSize: '0.9rem' };
  const btnStyle = {
    padding: '0.6rem 1.2rem', background: 'linear-gradient(135deg,#06b6d4,#3b82f6)',
    color: '#fff', border: 'none', borderRadius: '0.4rem', fontWeight: '600',
    cursor: 'pointer', fontSize: '0.9rem'
  };
  const btnDanger = { ...btnStyle, background: 'linear-gradient(135deg,#ef4444,#dc2626)' };
  const btnSecondary = { ...btnStyle, background: 'rgba(59,130,246,0.3)', border: '1px solid #3b82f6' };
  const formGroup = { marginBottom: '1rem' };
  const formRow = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' };

  return (
    <>
      <style>{`
        :root { --cyan:#06b6d4; --blue:#3b82f6; --dark:#0f172a; --card:#1e293b; --glow:rgba(6,182,212,0.2); }
        .editor-wrap { padding:1.5rem; background:linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#0f172a 100%); min-height:100vh; color:#fff; }
        .acc-item { border:1px solid var(--glow); border-radius:0.5rem; overflow:hidden; background:rgba(30,41,59,0.3); transition:all 0.3s; margin-bottom:0.5rem; }
        .acc-item:hover { border-color:var(--cyan); }
        .acc-head { padding:1rem; background:rgba(30,41,59,0.4); border:none; color:#fff; cursor:pointer; display:flex; justify-content:space-between; align-items:center; font-size:0.95rem; font-weight:600; width:100%; text-align:left; transition:all 0.3s; }
        .acc-head:hover, .acc-head.active { background:rgba(6,182,212,0.15); color:var(--cyan); }
        .acc-head.active { border-bottom:2px solid var(--cyan); }
        .acc-toggle { transition:transform 0.3s; }
        .acc-head.active .acc-toggle { transform:rotate(180deg); }
        .acc-body { padding:1.25rem; background:rgba(15,23,42,0.5); border-top:1px solid var(--glow); }
        input[type=text].ef-inp, input[type=email].ef-inp, input[type=number].ef-inp, input[type=color].ef-inp, input[type=url].ef-inp, select.ef-inp, textarea.ef-inp { width:100%; padding:0.6rem; background:rgba(30,41,59,0.8); border:1px solid var(--glow); border-radius:0.4rem; color:#fff; font-size:0.9rem; box-sizing:border-box; font-family:inherit; transition:all 0.3s; }
        input[type=text].ef-inp:focus, textarea.ef-inp:focus, select.ef-inp:focus { outline:none; border-color:var(--cyan); box-shadow:0 0 0 3px rgba(6,182,212,0.1); }
        select.ef-inp option { background:#1e293b; color:#fff; }
        .ef-inp::-webkit-autofill { -webkit-box-shadow: 0 0 0 1000px rgba(30,41,59,0.8) inset !important; -webkit-text-fill-color: #fff !important; }
        .ef-inp::-webkit-autofill:focus { -webkit-box-shadow: 0 0 0 1000px rgba(30,41,59,0.8) inset !important; -webkit-text-fill-color: #fff !important; }
        .ef-inp::placeholder { color: #94a3b8 !important; }
        textarea.ef-inp { color: #fff !important; }
        .section-title { font-size:1rem; font-weight:600; color:var(--cyan); margin:0 0 1rem 0; padding-bottom:0.75rem; border-bottom:1px solid var(--glow); }
        .brand-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(180px,1fr)); gap:1rem; margin-top:1rem; }
        .brand-card { background:rgba(30,41,59,0.5); border:1px solid var(--glow); border-radius:0.5rem; padding:1rem; text-align:center; transition:all 0.3s; }
        .brand-card:hover { border-color:var(--cyan); transform:translateY(-3px); box-shadow:0 8px 20px rgba(6,182,212,0.2); }
        .brand-logo { width:80px; height:80px; object-fit:contain; border-radius:0.5rem; margin:0 auto 0.75rem auto; display:block; background:rgba(255,255,255,0.05); padding:0.5rem; }
        .logo-placeholder { width:80px; height:80px; border-radius:0.5rem; margin:0 auto 0.75rem auto; background:rgba(6,182,212,0.1); border:2px dashed var(--glow); display:flex; align-items:center; justify-content:center; font-size:2rem; }
        .banner-card { background:rgba(30,41,59,0.5); border:1px solid var(--glow); border-radius:0.5rem; overflow:hidden; margin-bottom:0.75rem; transition:all 0.3s; }
        .banner-card:hover { border-color:var(--cyan); }
        .banner-preview { padding:1rem 1.25rem; display:flex; align-items:center; justify-content:space-between; gap:1rem; }
        .banner-badge { font-size:0.7rem; font-weight:700; padding:0.2rem 0.6rem; border-radius:50px; background:rgba(6,182,212,0.2); color:var(--cyan); border:1px solid var(--cyan); }
        .badge-active { background:rgba(16,185,129,0.2); color:#10b981; border-color:#10b981; }
        .badge-inactive { background:rgba(107,114,128,0.2); color:#6b7280; border-color:#6b7280; }
        .color-row { display:flex; gap:1rem; flex-wrap:wrap; }
        .color-pick { display:flex; flex-direction:column; gap:0.3rem; }
        .color-pick label { color:var(--cyan); font-size:0.8rem; font-weight:600; }
        .color-pick input[type=color] { width:48px; height:36px; border-radius:0.3rem; border:1px solid var(--glow); background:none; cursor:pointer; padding:2px; }
        .toggle-switch { position:relative; display:inline-block; width:46px; height:24px; }
        .toggle-switch input { opacity:0; width:0; height:0; }
        .toggle-slider { position:absolute; cursor:pointer; top:0; left:0; right:0; bottom:0; background:#374151; border-radius:24px; transition:.3s; }
        .toggle-slider:before { position:absolute; content:""; height:18px; width:18px; left:3px; bottom:3px; background:#fff; border-radius:50%; transition:.3s; }
        input:checked + .toggle-slider { background:var(--cyan); }
        input:checked + .toggle-slider:before { transform:translateX(22px); }
        @media(max-width:768px) { .editor-wrap { padding:1rem; } }
      `}</style>

      <div className="editor-wrap">
        {/* Header */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', background: 'linear-gradient(135deg,#06b6d4,#3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: '0 0 0.5rem 0' }}>
            🎨 Frontend Editor
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: 0 }}>Manage homepage content, banners & pages</p>
        </div>

        {/* Stats Dashboard */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          {[
            { label: 'Banners', value: banners.length, icon: '📢' },
            { label: 'Status', value: loading ? '⏳' : '✅', icon: '' }
          ].map((stat, i) => (
            <div key={i} style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid var(--cyan)', borderRadius: '0.5rem', padding: '1rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.75rem', color: '#06b6d4', fontWeight: 'bold' }}>{stat.value}</div>
              <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '0.3rem' }}>{stat.icon} {stat.label}</div>
            </div>
          ))}
        </div>

        {message && (
          <div style={{ padding: '0.75rem 1rem', borderRadius: '0.5rem', marginBottom: '1rem', fontWeight: '600', fontSize: '0.9rem', background: message.includes('✅') ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)', color: message.includes('✅') ? '#10b981' : '#ef4444', border: `1px solid ${message.includes('✅') ? '#10b981' : '#ef4444'}` }}>
            {message}
          </div>
        )}

        <div style={{ marginBottom: '1.5rem' }}>
          <button style={{ ...btnStyle, fontSize: '0.85rem', padding: '0.5rem 1rem' }} onClick={() => { fetchPages(); fetchBrands(); fetchBanners(); setMessage('✅ Content synced!'); }}>
            🔄 Refresh / Sync All Content
          </button>
        </div>

        {/* Accordion Sections */}
        {accordionSections.map(section => (
          <div key={section.id} className="acc-item">
            <button className={`acc-head ${expandedAccordion === section.id ? 'active' : ''}`} onClick={() => setExpandedAccordion(expandedAccordion === section.id ? null : section.id)}>
              <span>{section.label}</span>
              <span className="acc-toggle">▼</span>
            </button>

            {expandedAccordion === section.id && (
              <div className="acc-body">

                {/* ── BANNERS ── */}
                {section.id === 'banners' && (
                  <div>
                    <h3 className="section-title">{editingBanner ? '✏️ Edit Banner' : '➕ Create New Banner'}</h3>
                    <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '1rem' }}>
                      Create promotional banners like "Big Savings on Premium Electricals", sale banners, etc.
                    </p>

                    {/* Banner Type & Position */}
                    <div style={formRow}>
                      <div style={formGroup}>
                        <label style={labelStyle}>Banner Type</label>
                        <select className="ef-inp" value={editingBanner ? editingBanner.banner_type : newBanner.banner_type} onChange={(e) => editingBanner ? setEditingBanner({ ...editingBanner, banner_type: e.target.value }) : setNewBanner({ ...newBanner, banner_type: e.target.value })}>
                          <option value="promotional">📢 Promotional</option>
                          <option value="savings">💰 Big Savings</option>
                          <option value="sale">🔥 Sale / Discount</option>
                          <option value="featured">⭐ Featured</option>
                          <option value="custom">🎨 Custom</option>
                        </select>
                      </div>
                      <div style={formGroup}>
                        <label style={labelStyle}>Position</label>
                        <select className="ef-inp" value={editingBanner ? editingBanner.position : newBanner.position} onChange={(e) => editingBanner ? setEditingBanner({ ...editingBanner, position: e.target.value }) : setNewBanner({ ...newBanner, position: e.target.value })}>
                          <option value="top">⬆️ Top of Page</option>
                          <option value="middle">↔️ Middle Section</option>
                          <option value="bottom">⬇️ Bottom of Page</option>
                          <option value="sidebar">📌 Sidebar</option>
                        </select>
                      </div>
                    </div>

                    {/* Text Content */}
                    <div style={formGroup}>
                      <label style={labelStyle}>🏷️ Badge Text <span style={{ color: '#64748b', fontWeight: '400' }}>(e.g., "LIMITED OFFER")</span></label>
                      <input type="text" className="ef-inp" placeholder="SALE | OFFER | NEW | HOT DEAL" value={editingBanner ? editingBanner.badge_text : newBanner.badge_text} onChange={(e) => editingBanner ? setEditingBanner({ ...editingBanner, badge_text: e.target.value }) : setNewBanner({ ...newBanner, badge_text: e.target.value })} />
                    </div>

                    <div style={formGroup}>
                      <label style={labelStyle}>📌 Main Title *</label>
                      <input type="text" className="ef-inp" placeholder='e.g., Big Savings on Premium Electricals' value={editingBanner ? editingBanner.title : newBanner.title} onChange={(e) => editingBanner ? setEditingBanner({ ...editingBanner, title: e.target.value }) : setNewBanner({ ...newBanner, title: e.target.value })} />
                    </div>

                    <div style={formGroup}>
                      <label style={labelStyle}>📝 Subtitle</label>
                      <input type="text" className="ef-inp" placeholder='e.g., Up to 40% Off on Top Brands' value={editingBanner ? editingBanner.subtitle : newBanner.subtitle} onChange={(e) => editingBanner ? setEditingBanner({ ...editingBanner, subtitle: e.target.value }) : setNewBanner({ ...newBanner, subtitle: e.target.value })} />
                    </div>

                    <div style={formGroup}>
                      <label style={labelStyle}>✨ Tag Line <span style={{ color: '#64748b', fontWeight: '400' }}>(small text below subtitle)</span></label>
                      <input type="text" className="ef-inp" placeholder='e.g., Free shipping on orders above ₹999' value={editingBanner ? editingBanner.tag_line : newBanner.tag_line} onChange={(e) => editingBanner ? setEditingBanner({ ...editingBanner, tag_line: e.target.value }) : setNewBanner({ ...newBanner, tag_line: e.target.value })} />
                    </div>

                    {/* CTA Link */}
                    <div style={formGroup}>
                      <label style={labelStyle}>🔗 Banner Link (clicked when user taps the image)</label>
                      <input type="text" className="ef-inp" placeholder="/shop" value={editingBanner ? editingBanner.button_link : newBanner.button_link} onChange={(e) => editingBanner ? setEditingBanner({ ...editingBanner, button_link: e.target.value }) : setNewBanner({ ...newBanner, button_link: e.target.value })} />
                    </div>

                    {((editingBanner ? editingBanner.banner_type : newBanner.banner_type) !== 'custom') && (
                      <div style={formGroup}>
                        <label style={labelStyle}>🔘 Button Text</label>
                        <input type="text" className="ef-inp" placeholder="Shop Now" value={editingBanner ? editingBanner.button_text : newBanner.button_text} onChange={(e) => editingBanner ? setEditingBanner({ ...editingBanner, button_text: e.target.value }) : setNewBanner({ ...newBanner, button_text: e.target.value })} />
                        <small style={{ color: '#94a3b8' }}>Displayed as call-to-action button for non-custom banners.</small>
                      </div>
                    )}
                    {((editingBanner ? editingBanner.banner_type : newBanner.banner_type) === 'custom') && (
                      <p style={{ color: '#94a3b8', marginTop: '0.35rem' }}>In Custom mode, click action applies to the full banner image (no separate button rendered on customer site).</p>
                    )}

                    {/* Colors */}
                    <div style={formGroup}>
                      <label style={labelStyle}>🎨 Banner Colors</label>
                      <div className="color-row">
                        {[
                          { key: 'bg_color', label: 'Background' },
                          { key: 'text_color', label: 'Text Color' },
                          { key: 'accent_color', label: 'Accent Color' }
                        ].map(c => (
                          <div key={c.key} className="color-pick">
                            <label>{c.label}</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <input type="color" value={(editingBanner || newBanner)[c.key]} onChange={(e) => editingBanner ? setEditingBanner({ ...editingBanner, [c.key]: e.target.value }) : setNewBanner({ ...newBanner, [c.key]: e.target.value })} style={{ width: '48px', height: '36px', borderRadius: '0.3rem', border: '1px solid rgba(6,182,212,0.2)', background: 'none', cursor: 'pointer', padding: '2px' }} />
                              <input type="text" className="ef-inp" style={{ width: '90px' }} value={(editingBanner || newBanner)[c.key]} onChange={(e) => editingBanner ? setEditingBanner({ ...editingBanner, [c.key]: e.target.value }) : setNewBanner({ ...newBanner, [c.key]: e.target.value })} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Banner Preview */}
                    {((editingBanner || newBanner).title) && (
                      <div style={{ marginBottom: '1rem' }}>
                        <label style={labelStyle}>👁️ Live Preview</label>
                        <div style={{ background: (editingBanner || newBanner).bg_color, borderRadius: '0.5rem', padding: '1.5rem 2rem', position: 'relative', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                          {(editingBanner || newBanner).badge_text && (
                            <span style={{ fontSize: '0.7rem', fontWeight: '700', padding: '0.25rem 0.75rem', borderRadius: '50px', background: (editingBanner || newBanner).accent_color, color: '#000', display: 'inline-block', marginBottom: '0.75rem' }}>
                              {(editingBanner || newBanner).badge_text}
                            </span>
                          )}
                          <h2 style={{ color: (editingBanner || newBanner).text_color, margin: '0 0 0.5rem 0', fontSize: '1.5rem', fontWeight: '800' }}>{(editingBanner || newBanner).title}</h2>
                          {(editingBanner || newBanner).subtitle && <p style={{ color: (editingBanner || newBanner).accent_color, margin: '0 0 0.4rem 0', fontWeight: '600' }}>{(editingBanner || newBanner).subtitle}</p>}
                          {(editingBanner || newBanner).tag_line && <p style={{ color: (editingBanner || newBanner).text_color, margin: '0 0 1rem 0', opacity: 0.7, fontSize: '0.85rem' }}>{(editingBanner || newBanner).tag_line}</p>}
                          {(editingBanner || newBanner).button_text && (
                            <button style={{ padding: '0.5rem 1.25rem', background: (editingBanner || newBanner).accent_color, color: '#000', border: 'none', borderRadius: '0.3rem', fontWeight: '700', cursor: 'pointer', fontSize: '0.9rem' }}>
                              {(editingBanner || newBanner).button_text} →
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Sort Order & Active */}
                    <div style={formRow}>
                      <div style={formGroup}><label style={labelStyle}>Sort Order</label><input type="number" className="ef-inp" min="0" value={editingBanner ? editingBanner.sort_order : newBanner.sort_order} onChange={(e) => editingBanner ? setEditingBanner({ ...editingBanner, sort_order: e.target.value }) : setNewBanner({ ...newBanner, sort_order: e.target.value })} /></div>
                      <div style={formGroup}>
                        <label style={labelStyle}>Status</label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
                          <label className="toggle-switch">
                            <input type="checkbox" checked={(editingBanner || newBanner).is_active == 1} onChange={(e) => editingBanner ? setEditingBanner({ ...editingBanner, is_active: e.target.checked ? 1 : 0 }) : setNewBanner({ ...newBanner, is_active: e.target.checked ? 1 : 0 })} />
                            <span className="toggle-slider"></span>
                          </label>
                          <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{(editingBanner || newBanner).is_active ? '🟢 Active' : '⚪ Inactive'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Image Upload */}
                    <div style={formGroup}>
                      <label style={labelStyle}>🖼️ Banner Image <span style={{ color: '#64748b', fontWeight: '400' }}>(optional)</span></label>
                      <input type="file" accept="image/*" className="ef-inp" onChange={(e) => handleImageChange(e, 'banner')} />
                      {(editingBanner?.image || newBanner.image) && <img src={editingBanner?.image || newBanner.image} alt="Preview" style={{ marginTop: '0.75rem', maxWidth: '250px', maxHeight: '120px', objectFit: 'cover', borderRadius: '0.4rem' }} />}
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <button style={btnStyle} onClick={saveBanner} disabled={loading}>{loading ? '⏳ Saving...' : editingBanner ? '✅ Update Banner' : '➕ Create Banner'}</button>
                      {editingBanner && <button style={btnSecondary} onClick={() => { setEditingBanner(null); setNewBanner({ title: '', subtitle: '', tag_line: '', badge_text: '', button_text: 'Shop Now', button_link: '/shop', image: '', bg_color: '#1e293b', text_color: '#ffffff', accent_color: '#06b6d4', position: 'middle', banner_type: 'promotional', is_active: 1, sort_order: 0 }); }}>❌ Cancel</button>}
                    </div>

                    {/* Existing Banners List */}
                    <h3 className="section-title" style={{ marginTop: '1.5rem' }}>
                      📢 Existing Banners
                      <span style={{ marginLeft: '0.75rem', fontSize: '0.8rem', background: 'rgba(6,182,212,0.2)', padding: '0.2rem 0.5rem', borderRadius: '12px' }}>{banners.length}</span>
                    </h3>

                    {banners.length > 0 ? banners.map(banner => (
                      <div key={banner.id} className="banner-card">
                        <div className="banner-preview" style={{ background: banner.bg_color }}>
                          <div style={{ flex: 1 }}>
                            {banner.badge_text && <span style={{ fontSize: '0.65rem', fontWeight: '700', padding: '0.15rem 0.5rem', borderRadius: '50px', background: banner.accent_color, color: '#000', display: 'inline-block', marginBottom: '0.4rem' }}>{banner.badge_text}</span>}
                            <h4 style={{ color: banner.text_color, margin: '0 0 0.2rem 0', fontSize: '1rem' }}>{banner.title}</h4>
                            {banner.subtitle && <p style={{ color: banner.accent_color, margin: '0', fontSize: '0.8rem' }}>{banner.subtitle}</p>}
                          </div>
                          <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0, flexDirection: 'column', alignItems: 'flex-end' }}>
                            <div style={{ display: 'flex', gap: '0.4rem' }}>
                              <span className={`banner-badge ${banner.is_active ? 'badge-active' : 'badge-inactive'}`}>{banner.is_active ? '🟢 Active' : '⚪ Off'}</span>
                              <span className="banner-badge">{banner.banner_type}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '0.4rem' }}>
                              <button style={{ ...btnSecondary, fontSize: '0.75rem', padding: '0.3rem 0.6rem' }} onClick={() => setEditingBanner({ ...banner })}>✏️ Edit</button>
                              <button style={{ ...btnStyle, fontSize: '0.75rem', padding: '0.3rem 0.6rem', background: banner.is_active ? 'rgba(107,114,128,0.5)' : 'rgba(16,185,129,0.5)' }} onClick={() => toggleBannerActive(banner)}>{banner.is_active ? '⏸️' : '▶️'}</button>
                              <button style={{ ...btnDanger, fontSize: '0.75rem', padding: '0.3rem 0.6rem' }} onClick={() => deleteBanner(banner.id)}>🗑️</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )) : (
                      <p style={{ color: '#94a3b8', fontSize: '0.9rem', fontStyle: 'italic', padding: '1.5rem', textAlign: 'center', background: 'rgba(30,41,59,0.3)', borderRadius: '0.5rem' }}>
                        No banners yet. Create your first promotional banner!
                      </p>
                    )}
                  </div>
                )}

                {/* ── ABOUT ── */}
                {section.id === 'about' && (
                  <div>
                    <div style={formGroup}><label style={labelStyle}>Page Title</label><input type="text" className="ef-inp" value={aboutData.title} onChange={(e) => handleAboutDataChange('title', e.target.value)} /></div>
                    <div style={formGroup}><label style={labelStyle}>Main Image</label><input type="file" className="ef-inp" onChange={(e) => handleImageChange(e, 'about')} />{aboutData.image && <img src={aboutData.image} alt="About" style={{ marginTop: '0.75rem', maxWidth: '300px', maxHeight: '200px', borderRadius: '0.4rem', objectFit: 'cover' }} />}</div>
                    <div style={formGroup}><label style={labelStyle}>Description</label><textarea className="ef-inp" value={aboutData.description} onChange={(e) => handleAboutDataChange('description', e.target.value)} rows="4" /></div>
                    <div style={formGroup}><label style={labelStyle}>🎯 Mission</label><textarea className="ef-inp" value={aboutData.mission} onChange={(e) => handleAboutDataChange('mission', e.target.value)} rows="3" /></div>
                    <div style={formGroup}><label style={labelStyle}>👁️ Vision</label><textarea className="ef-inp" value={aboutData.vision} onChange={(e) => handleAboutDataChange('vision', e.target.value)} rows="3" /></div>

                    {/* Team Members */}
                    <div style={{ marginTop: '1.5rem', padding: '1rem', borderTop: '1px solid rgba(6,182,212,0.2)' }}>
                      <h4 style={{ color: '#06b6d4', marginBottom: '1rem' }}>👥 Manage Team Members</h4>
                      {aboutData.team.length > 0 && aboutData.team.map((member, index) => (
                        <div key={index}>
                          {editingTeamIndex === index ? (
                            <div style={{ background: 'rgba(34,197,94,0.1)', border: '2px solid rgba(34,197,94,0.5)', borderRadius: '0.5rem', padding: '1rem', marginBottom: '0.75rem' }}>
                              <h6 style={{ color: '#22c55e', marginBottom: '0.75rem' }}>✏️ Editing: {member.name}</h6>
                              <div style={formGroup}><input type="text" className="ef-inp" value={editingTeamMember.name} onChange={(e) => setEditingTeamMember({ ...editingTeamMember, name: e.target.value })} placeholder="Name" /></div>
                              <div style={formGroup}><input type="text" className="ef-inp" value={editingTeamMember.role} onChange={(e) => setEditingTeamMember({ ...editingTeamMember, role: e.target.value })} placeholder="Role" /></div>
                              <div style={formGroup}><input type="text" className="ef-inp" value={editingTeamMember.icon} onChange={(e) => setEditingTeamMember({ ...editingTeamMember, icon: e.target.value })} placeholder="Icon emoji" maxLength="10" /></div>
                              <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button style={{ ...btnStyle, flex: 1, background: 'rgba(34,197,94,0.7)' }} onClick={saveEditTeamMember}>✅ Save</button>
                                <button style={{ ...btnDanger, flex: 1 }} onClick={cancelEditTeamMember}>❌ Cancel</button>
                              </div>
                            </div>
                          ) : (
                            <div style={{ background: 'rgba(6,182,212,0.05)', border: '1px solid rgba(6,182,212,0.2)', borderRadius: '0.5rem', padding: '0.75rem', marginBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                {member.icon && <span style={{ fontSize: '28px' }}>{member.icon}</span>}
                                {member.image && <img src={member.image} alt={member.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />}
                                <div>
                                  <p style={{ color: '#fff', margin: '0 0 0.25rem 0', fontWeight: '600' }}>{member.name}</p>
                                  <p style={{ color: '#94a3b8', margin: 0, fontSize: '0.85rem' }}>{member.role}</p>
                                </div>
                              </div>
                              <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button style={{ ...btnSecondary, fontSize: '0.75rem', padding: '0.4rem 0.6rem' }} onClick={() => startEditTeamMember(index)}>✏️</button>
                                <button style={{ ...btnDanger, fontSize: '0.75rem', padding: '0.4rem 0.6rem' }} onClick={() => removeTeamMember(index)}>🗑️</button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                      <div style={{ background: 'rgba(6,182,212,0.1)', padding: '1rem', borderRadius: '0.5rem' }}>
                        <h5 style={{ color: '#06b6d4', fontSize: '0.9rem', marginBottom: '0.75rem' }}>➕ Add Team Member</h5>
                        <div style={formGroup}><input type="text" className="ef-inp" value={newTeamMember.name} onChange={(e) => setNewTeamMember({ ...newTeamMember, name: e.target.value })} placeholder="Name" /></div>
                        <div style={formGroup}><input type="text" className="ef-inp" value={newTeamMember.role} onChange={(e) => setNewTeamMember({ ...newTeamMember, role: e.target.value })} placeholder="Role" /></div>
                        <div style={formGroup}><input type="text" className="ef-inp" value={newTeamMember.icon} onChange={(e) => setNewTeamMember({ ...newTeamMember, icon: e.target.value })} placeholder="Icon emoji" maxLength="10" /></div>
                        <div style={formGroup}><input type="file" className="ef-inp" onChange={(e) => handleImageChange(e, 'team')} />{newTeamMember.image && <img src={newTeamMember.image} alt="preview" style={{ marginTop: '0.5rem', width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />}</div>
                        <button style={{ ...btnStyle, width: '100%' }} onClick={addTeamMember}>➕ Add Member</button>
                      </div>
                    </div>
                    <button style={{ ...btnStyle, marginTop: '1.5rem', width: '100%' }} onClick={() => savePage('about')} disabled={loading}>{loading ? '⏳ Saving...' : '💾 Save About Page'}</button>
                  </div>
                )}

                {/* ── TERMS ── */}
                {section.id === 'terms' && (
                  <div>
                    <div style={formGroup}><label style={labelStyle}>📋 Title</label><input type="text" className="ef-inp" value={termsData.title} onChange={(e) => setTermsData({ ...termsData, title: e.target.value })} /></div>
                    <div style={formGroup}><label style={labelStyle}>📝 Content</label><textarea className="ef-inp" value={termsData.content} onChange={(e) => setTermsData({ ...termsData, content: e.target.value })} rows="10" /></div>
                    <button style={{ ...btnStyle, width: '100%' }} onClick={() => savePage('terms')} disabled={loading}>{loading ? '⏳ Saving...' : '💾 Save Terms'}</button>
                  </div>
                )}

                {/* ── PRIVACY ── */}
                {section.id === 'privacy' && (
                  <div>
                    <div style={formGroup}><label style={labelStyle}>🔒 Title</label><input type="text" className="ef-inp" value={privacyData.title} onChange={(e) => setPrivacyData({ ...privacyData, title: e.target.value })} /></div>
                    <div style={formGroup}><label style={labelStyle}>📝 Content</label><textarea className="ef-inp" value={privacyData.content} onChange={(e) => setPrivacyData({ ...privacyData, content: e.target.value })} rows="10" /></div>
                    <button style={{ ...btnStyle, width: '100%' }} onClick={() => savePage('privacy')} disabled={loading}>{loading ? '⏳ Saving...' : '💾 Save Privacy Policy'}</button>
                  </div>
                )}

                {/* ── FAQ ── */}
                {section.id === 'faq' && (
                  <div>
                    <div style={formGroup}><label style={labelStyle}>📌 FAQ Title</label><input type="text" className="ef-inp" value={faqData.title} onChange={(e) => setFaqData({ ...faqData, title: e.target.value })} /></div>
                    <div style={formGroup}><label style={labelStyle}>📝 Description</label><textarea className="ef-inp" value={faqData.description} onChange={(e) => setFaqData({ ...faqData, description: e.target.value })} rows="3" /></div>
                    <div style={{ marginTop: '1.5rem', padding: '1rem', borderTop: '1px solid rgba(6,182,212,0.2)' }}>
                      <h4 style={{ color: '#06b6d4', marginBottom: '1rem' }}>❓ FAQ Items</h4>
                      {faqData.faqs.map((faq, index) => (
                        <div key={index}>
                          {editingFaqIndex === index ? (
                            <div style={{ background: 'rgba(34,197,94,0.1)', border: '2px solid rgba(34,197,94,0.5)', borderRadius: '0.5rem', padding: '1rem', marginBottom: '0.75rem' }}>
                              <div style={formGroup}><label style={labelStyle}>Question</label><input type="text" className="ef-inp" value={editingFaqItem.question} onChange={(e) => setEditingFaqItem({ ...editingFaqItem, question: e.target.value })} /></div>
                              <div style={formGroup}><label style={labelStyle}>Answer</label><textarea className="ef-inp" value={editingFaqItem.answer} onChange={(e) => setEditingFaqItem({ ...editingFaqItem, answer: e.target.value })} rows="5" /></div>
                              <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button style={{ ...btnStyle, flex: 1, background: 'rgba(34,197,94,0.7)' }} onClick={saveEditFaqItem}>✅ Save</button>
                                <button style={{ ...btnDanger, flex: 1 }} onClick={cancelEditFaqItem}>❌ Cancel</button>
                              </div>
                            </div>
                          ) : (
                            <div style={{ background: 'rgba(6,182,212,0.05)', border: '1px solid rgba(6,182,212,0.2)', borderRadius: '0.5rem', padding: '0.75rem', marginBottom: '0.75rem' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                                <div style={{ flex: 1 }}>
                                  <p style={{ color: '#fff', margin: '0 0 0.25rem 0', fontWeight: '600' }}>Q: {faq.question}</p>
                                  <p style={{ color: '#94a3b8', margin: 0, fontSize: '0.85rem' }}>A: {faq.answer.substring(0, 100)}...</p>
                                </div>
                                <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
                                  <button style={{ ...btnSecondary, fontSize: '0.75rem', padding: '0.4rem' }} onClick={() => startEditFaqItem(index)}>✏️</button>
                                  <button style={{ ...btnDanger, fontSize: '0.75rem', padding: '0.4rem' }} onClick={() => removeFaqItem(index)}>🗑️</button>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                      <div style={{ background: 'rgba(6,182,212,0.1)', padding: '1rem', borderRadius: '0.5rem' }}>
                        <h5 style={{ color: '#06b6d4', fontSize: '0.9rem', marginBottom: '0.75rem' }}>➕ Add FAQ</h5>
                        <div style={formGroup}><input type="text" className="ef-inp" value={newFaqItem.question} onChange={(e) => setNewFaqItem({ ...newFaqItem, question: e.target.value })} placeholder="Question?" /></div>
                        <div style={formGroup}><textarea className="ef-inp" value={newFaqItem.answer} onChange={(e) => setNewFaqItem({ ...newFaqItem, answer: e.target.value })} placeholder="Answer..." rows="5" /></div>
                        <button style={{ ...btnStyle, width: '100%' }} onClick={addFaqItem}>➕ Add FAQ Item</button>
                      </div>
                    </div>
                    <button style={{ ...btnStyle, marginTop: '1.5rem', width: '100%' }} onClick={() => savePage('faq')} disabled={loading}>{loading ? '⏳ Saving...' : '💾 Save FAQ Page'}</button>
                  </div>
                )}

                {/* ── CONTACT ── */}
                {section.id === 'contact' && (
                  <div>
                    <div style={formGroup}><label style={labelStyle}>📧 Title</label><input type="text" className="ef-inp" value={contactData.title} onChange={(e) => setContactData({ ...contactData, title: e.target.value })} /></div>
                    <div style={formGroup}><label style={labelStyle}>📝 Description</label><textarea className="ef-inp" value={contactData.description} onChange={(e) => setContactData({ ...contactData, description: e.target.value })} rows="3" /></div>
                    <div style={formRow}>
                      <div style={formGroup}><label style={labelStyle}>📞 Phone</label><input type="text" className="ef-inp" value={contactData.phone} onChange={(e) => setContactData({ ...contactData, phone: e.target.value })} placeholder="+91 98765 43210" /></div>
                      <div style={formGroup}><label style={labelStyle}>📧 Email</label><input type="email" className="ef-inp" value={contactData.email} onChange={(e) => setContactData({ ...contactData, email: e.target.value })} /></div>
                    </div>
                    <div style={formGroup}><label style={labelStyle}>📍 Address</label><textarea className="ef-inp" value={contactData.address} onChange={(e) => setContactData({ ...contactData, address: e.target.value })} rows="3" /></div>
                    <div style={formGroup}><label style={labelStyle}>⏰ Business Hours</label><textarea className="ef-inp" value={contactData.hours} onChange={(e) => setContactData({ ...contactData, hours: e.target.value })} rows="3" /></div>
                    <button style={{ ...btnStyle, width: '100%' }} onClick={() => savePage('contact')} disabled={loading}>{loading ? '⏳ Saving...' : '💾 Save Contact Page'}</button>
                  </div>
                )}

              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default FrontendEditor;