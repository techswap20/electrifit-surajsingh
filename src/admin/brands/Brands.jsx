import React, { useState, useEffect } from 'react';
import { API_BASE_URL, BACKEND_URL } from '../../config/api';
import { getImageUrl } from '../../utils/imageHelper';

const Brands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState('');
  const [currentBrand, setCurrentBrand] = useState({ id: '', name: '', slug: '', image: '', description: '', color: '' });

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/brands.php`);
      const json = await res.json();
      if (json.success) setBrands(json.data || []);
    } catch (err) {
      console.error('Error fetching brands', err);
    } finally { setLoading(false); }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) { alert('Invalid image type'); return; }
    if (file.size > 5 * 1024 * 1024) { alert('File too large'); return; }

    setUploading(true);
    try {
      const fd = new FormData(); fd.append('image', file); fd.append('folder', 'brands');
      const resp = await fetch(`${API_BASE_URL}/upload-brand.php`, { method: 'POST', body: fd });
      const data = await resp.json();
      if (data.success) {
        const imagePath = data.path || data.url;
        setCurrentBrand(prev => ({ ...prev, image: imagePath }));
        setImagePreview(getImageUrl(imagePath));
        alert('Image uploaded successfully!');
      } else alert('Upload failed: ' + data.message);
    } catch (err) { console.error(err); alert('Upload failed'); }
    finally { setUploading(false); }
  };

  const handleAdd = () => { setEditMode(false); setCurrentBrand({ id: '', name: '', slug: '', image: '', description: '', color: '' }); setImagePreview(''); setShowModal(true); };

  const handleEdit = (b) => {
    setEditMode(true);
    setCurrentBrand({ id: b.id, name: b.name, slug: b.slug || '', image: b.image || b.logo || '' , description: b.description || '', color: b.color || '' });
    const initial = b.image || b.logo || '';
    setImagePreview(getImageUrl(initial));
    setShowModal(true);
  };

  // Try to resolve an image URL by testing the returned URL and common fallbacks
  const resolveImageUrl = async (url) => {
    if (!url) return url;

    const tryUrl = async (candidate) => {
      try {
        const res = await fetch(candidate, { method: 'HEAD' });
        if (res.ok) return true;
      } catch (e) {
        // ignore
      }
      return false;
    };

    // If URL is already reachable, return it
    if (await tryUrl(url)) return url;

    // Build fallbacks using BACKEND_URL and pathname
    let pathname = url;
    try {
      const u = new URL(url);
      pathname = u.pathname;
    } catch (e) {
      // leave pathname as-is
    }

    const candidates = [
      `${BACKEND_URL.replace(/\/+$/, '')}${pathname}`,
      `${BACKEND_URL.replace(/\/+$/, '')}/backend${pathname}`,
      pathname.replace('/backend/uploads', '/uploads')
    ];

    for (const c of candidates) {
      if (!c) continue;
      if (await tryUrl(c)) return c;
    }

    // fallback to original URL even if unreachable
    return url;
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this brand?')) return;
    try {
      const r = await fetch(`${API_BASE_URL}/brands.php?id=${id}`, { method: 'DELETE' });
      const j = await r.json(); if (j.success) { alert('Brand deleted'); fetchBrands(); } else alert('Delete failed: ' + j.message);
    } catch (err) { alert('Delete failed: ' + err.message); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentBrand.name.trim()) { alert('Please enter brand name'); return; }
    const slug = currentBrand.slug || currentBrand.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
    try {
      if (editMode) {
        const resp = await fetch(`${API_BASE_URL}/brands.php`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: currentBrand.id, name: currentBrand.name, slug, image: currentBrand.image, description: currentBrand.description, color: currentBrand.color }) });
        const j = await resp.json(); if (j.success) { alert('Brand updated'); fetchBrands(); setShowModal(false); }
        else alert('Update failed: ' + j.message);
      } else {
        const resp = await fetch(`${API_BASE_URL}/brands.php`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: currentBrand.name, slug, image: currentBrand.image, description: currentBrand.description, color: currentBrand.color }) });
        const j = await resp.json(); if (j.success) { alert('Brand created'); fetchBrands(); setShowModal(false); } else alert('Create failed: ' + j.message);
      }
      } catch (err) { alert('Save failed: ' + err.message); }
  };

  return (
    <>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      <style>{`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --border-glow: rgba(6, 182, 212, 0.2);
        }

        .admin-container {
          padding: 2rem;
          width: 100%;
          max-width: 100%;
          margin: 0;
          box-sizing: border-box;
          color: #fff;
        }

        .top-navbar {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-glow);
          padding: 1.5rem 2rem;
          margin: -2rem -2rem 2rem -2rem;
          border-radius: 0;
          box-sizing: border-box;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .page-title {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: bold;
          font-size: 2rem;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .add-btn {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          border: none;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .add-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(6,182,212,0.3); }

        .category-table-card {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1.5rem;
          width: 100%;
          overflow-x: auto;
        }

        .table { color: #fff; margin-bottom: 0; background: transparent !important; }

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

        .table tbody tr { border-bottom: 1px solid rgba(6, 182, 212, 0.15) !important; transition: all 0.3s; background: rgba(20, 30, 48, 0.8) !important; }
        .table tbody tr:hover { background: rgba(30, 41, 59, 0.95) !important; box-shadow: inset 0 0 15px rgba(6,182,212,0.2); }
        .table tbody td { border: none !important; padding: 1rem !important; vertical-align: middle; color: #e2e8f0 !important; background: transparent !important; }

        .category-img { width: 50px; height: 50px; border-radius: 0.5rem; object-fit: cover; border: 2px solid rgba(6,182,212,0.3); }

        .icon-btn { background: rgba(30,41,59,0.8); border: 1px solid rgba(6,182,212,0.3); color: #06b6d4; padding: 0.5rem 0.75rem; border-radius: 0.4rem; cursor: pointer; display: inline-flex; gap:0.3rem; align-items:center; }
        .icon-btn.danger { color: #ef4444; border-color: rgba(239,68,68,0.3); }
        .icon-btn:hover { background: rgba(6,182,212,0.2); border-color: rgba(6,182,212,0.6); color: #fff; }

        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.8); display:flex; justify-content:center; align-items:center; z-index:1000 }
        .modal-content { background: rgba(30,41,59,0.95); border:1px solid var(--border-glow); padding:2rem; border-radius:1rem; max-width:600px; width:90%; max-height:90vh; overflow-y:auto }

        .form-group { margin-bottom: 1.5rem }
        .form-label { color: #cbd5e1; font-weight:600; margin-bottom:0.5rem; display:block }
        .form-control { width:100%; background: rgba(15,23,42,0.8); border:1px solid rgba(6,182,212,0.3); color:#e2e8f0; padding:0.75rem; border-radius:0.5rem }
        .form-control:focus { outline:none; border-color:var(--electric-cyan); background: rgba(15,23,42,0.95); box-shadow:0 0 0 3px rgba(6,182,212,0.1) }
        .form-control::placeholder { color: #64748b; }
        textarea.form-control { color: #e2e8f0 !important; }
        select.form-control { color: #e2e8f0 !important; }
        select.form-control option { background: rgba(30, 41, 59, 0.95); color: #e2e8f0; }
        .form-control::-webkit-autofill { -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important; -webkit-text-fill-color: #e2e8f0 !important; }
        .form-control::-webkit-autofill:focus { -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important; -webkit-text-fill-color: #e2e8f0 !important; }

        @media (max-width:768px) { .admin-container { padding:1rem } .table { font-size:0.85rem } .category-img { width:40px; height:40px } }
      `}</style>

      <div className="admin-container">
        <div className="top-navbar">
          <div><h1 className="page-title">🏷️ Brand Management</h1></div>
          <button className="add-btn" onClick={handleAdd}>➕ Add New Brand</button>
        </div>

        {loading ? <div style={{padding: '2rem', color: 'var(--electric-cyan)'}}>⏳ Loading brands...</div> : (
          <div className="category-table-card">
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th style={{width:80}}>Image</th>
                    <th style={{width:300}}>Brand</th>
                    <th style={{width:200}}>Slug</th>
                    <th style={{width:200}}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {brands.length === 0 && (<tr><td colSpan={4} style={{padding:16}}>No brands yet</td></tr>)}
                  {brands.map(b => (
                    <tr key={b.id}>
                      <td>{b.image || b.logo ? <img src={getImageUrl(b.image || b.logo)} alt={b.name} className="category-img" /> : <div className="category-img" style={{background:'#1e293b',display:'flex',alignItems:'center',justifyContent:'center',color:'#64748b'}}>No Image</div>}</td>
                      <td><div style={{fontWeight:600}}>{b.name}</div>{b.description && <small style={{color:'#94a3b8'}}>{b.description}</small>}</td>
                      <td><code style={{color:'#06b6d4'}}>{b.slug}</code></td>
                      <td>
                        <div style={{display:'flex',gap:8}}>
                          <button className="icon-btn" onClick={() => handleEdit(b)}>✏️ Edit</button>
                          <button className="icon-btn danger" onClick={() => handleDelete(b.id)}>🗑️ Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {showModal && (
          <div className="modal-overlay" style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.8)',display:'flex',justifyContent:'center',alignItems:'center',zIndex:1000}} onClick={() => !editMode && setShowModal(false)}>
            <div className="modal-content" style={{background:'rgba(30,41,59,0.95)',border:'1px solid var(--border-glow)',padding:24,borderRadius:12,width:'90%',maxWidth:600}} onClick={e => e.stopPropagation()}>
              <h2 style={{color:'#e2e8f0',marginBottom:12}}>{editMode ? '✏️ Edit Brand' : '➕ Add New Brand'}</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Brand Name *</label>
                  <input type="text" className="form-control" value={currentBrand.name} onChange={e => setCurrentBrand({...currentBrand, name: e.target.value})} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Slug</label>
                  <input type="text" className="form-control" value={currentBrand.slug} onChange={e => setCurrentBrand({...currentBrand, slug: e.target.value})} />
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea className="form-control" rows={3} value={currentBrand.description || ''} onChange={e => setCurrentBrand({...currentBrand, description: e.target.value})} />
                </div>

                <div className="form-group">
                  <label className="form-label">Brand Color</label>
                  <input type="color" className="form-control" style={{height:48,cursor:'pointer'}} value={currentBrand.color || ''} onChange={e => setCurrentBrand({...currentBrand, color: e.target.value})} />
                </div>

                <div className="form-group">
                  <label className="form-label">Image (optional)</label>
                  <input type="file" className="form-control" accept="image/*" onChange={handleImageUpload} disabled={uploading} />
                  {imagePreview && <img src={imagePreview} alt="Preview" style={{ marginTop: '1rem', maxWidth: '200px', borderRadius: '0.5rem' }} />}
                </div>
                <div style={{display:'flex',gap:12,marginTop:16}}>
                  <button className="btn btn-primary" type="submit">{editMode ? 'Update' : 'Create'}</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Brands;
