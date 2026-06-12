import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';
import { getImageUrl } from '../../utils/imageHelper';

export default function SliderManagement() {
  const [sliders, setSliders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [mediaType, setMediaType] = useState('image');
  const [previewUrl, setPreviewUrl] = useState(null);
  const [sliderLink, setSliderLink] = useState('');

  useEffect(() => {
    fetchSliders();
  }, []);

  const fetchSliders = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/sliders.php`);
      const data = await response.json();
      if (data.success) {
        setSliders(data.data || []);
      } else {
        setError(data.message || 'Failed to fetch sliders');
      }
    } catch (err) {
      setError('Failed to fetch sliders: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setMediaType(file.type.startsWith('video/') ? 'video' : 'image');
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const uploadSlider = async () => {
    if (!selectedFile) {
      setError('Please select a media file (image or video)');
      return;
    }

    setUploadingMedia(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('media', selectedFile);
      formData.append('button_link', sliderLink || '');

      const response = await fetch(`${API_BASE_URL}/sliders.php`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSelectedFile(null);
        setPreviewUrl(null);
        setMediaType('image');
        setSliderLink('');
        fetchSliders();
      } else {
        setError(data.error || 'Failed to upload slider');
      }
    } catch (err) {
      setError('Failed to upload slider: ' + err.message);
    } finally {
      setUploadingMedia(false);
    }
  };

  const deleteSlider = async (id) => {
    if (!window.confirm('Delete this slider?')) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/sliders.php?id=${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (data.success) { fetchSliders(); }
    } catch (error) { setError('❌ Error deleting slider'); }
    finally { setLoading(false); }
  };

  // ── Styles ──────────────────────────────────────────────────────────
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
  const formGroup = { marginBottom: '1rem' };

  return (
    <>
      <style>{`
        :root { --cyan:#06b6d4; --blue:#3b82f6; --dark:#0f172a; --card:#1e293b; --glow:rgba(6,182,212,0.2); }
        .editor-wrap { padding:1.5rem; background:linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#0f172a 100%); min-height:100vh; color:#fff; }
        .section-title { font-size:1rem; font-weight:600; color:var(--cyan); margin:0 0 1rem 0; padding-bottom:0.75rem; border-bottom:1px solid var(--glow); }
        .slider-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(250px,1fr)); gap:1rem; margin-top:1rem; }
        .slider-card { background:rgba(30,41,59,0.5); border:1px solid var(--glow); border-radius:0.5rem; overflow:hidden; transition:all 0.3s; }
        .slider-card:hover { border-color:var(--cyan); transform:translateY(-3px); box-shadow:0 8px 20px rgba(6,182,212,0.2); }
        .slider-preview { height:150px; background:#000; display:flex; align-items:center; justify-content:center; overflow:hidden; }
        .slider-preview img, .slider-preview video { width:100%; height:100%; object-fit:cover; }
        .slider-info { padding:1rem; }
        .slider-link { color:#06b6d4; text-decoration:none; font-size:0.85rem; word-break:break-all; }
        .slider-link:hover { text-decoration:underline; }
        .upload-section { background:rgba(30,41,59,0.3); border:1px solid var(--glow); border-radius:0.5rem; padding:1.5rem; margin-bottom:1.5rem; }
        .preview-box { background:#000; border-radius:0.4rem; padding:1rem; margin-top:0.75rem; }
        input[type=file] { background:rgba(30,41,59,0.8); border:1px solid rgba(6,182,212,0.2); border-radius:0.4rem; color:#fff; padding:0.5rem; width:100%; }
        input[type=file]::file-selector-button { background:linear-gradient(135deg,#06b6d4,#3b82f6); color:#fff; border:none; padding:0.4rem 0.8rem; border-radius:0.3rem; margin-right:0.5rem; cursor:pointer; }
        input[type="text"], input[type="email"], input[type="password"], input[type="number"], textarea, select { color: #fff !important; background-color: rgba(15, 23, 42, 0.8) !important; }
        input[type="text"]::placeholder, input[type="email"]::placeholder, input[type="password"]::placeholder, input[type="number"]::placeholder, textarea::placeholder { color: #94a3b8 !important; }
        input::-webkit-autofill { -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important; -webkit-text-fill-color: #fff !important; }
        input::-webkit-autofill:focus { -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important; -webkit-text-fill-color: #fff !important; }
      `}</style>

      <div className="editor-wrap">
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ color: '#06b6d4', fontSize: '1.5rem', fontWeight: '700', margin: '0 0 0.5rem 0' }}>🖼️ Homepage Sliders</h1>
          <p style={{ color: '#94a3b8', margin: '0', fontSize: '0.9rem' }}>Manage full-screen banner images and videos for your homepage slider</p>
        </div>

        {error && (
          <div style={{ padding: '0.75rem 1rem', borderRadius: '0.5rem', marginBottom: '1rem', fontWeight: '600', fontSize: '0.9rem', background: 'rgba(239,68,68,0.2)', color: '#ef4444', border: '1px solid #ef4444' }}>
            ❌ {error}
          </div>
        )}

        {/* Upload Section */}
        <div className="upload-section">
          <h3 className="section-title">➕ Add New Slider</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div>
              <div style={formGroup}>
                <label style={labelStyle}>Banner Media *</label>
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileSelect}
                  style={{ ...inputStyle, padding: '0.5rem' }}
                />
                <small style={{ color: '#94a3b8', fontSize: '0.8rem', display: 'block', marginTop: '0.25rem' }}>
                  Recommended: 1920x600px images or MP4/WebM videos
                </small>
              </div>

              <div style={formGroup}>
                <label style={labelStyle}>Slide Link *</label>
                <input
                  type="url"
                  placeholder="/shop or https://site.com"
                  value={sliderLink}
                  onChange={(e) => setSliderLink(e.target.value)}
                  style={inputStyle}
                />
                <small style={{ color: '#94a3b8', fontSize: '0.8rem', display: 'block', marginTop: '0.25rem' }}>
                  URL to navigate when slide is clicked
                </small>
              </div>

              <button
                style={btnStyle}
                onClick={uploadSlider}
                disabled={!selectedFile || uploadingMedia || !sliderLink}
              >
                {uploadingMedia ? '⏳ Uploading...' : '➕ Upload Banner'}
              </button>
            </div>

            <div>
              {previewUrl && (
                <div>
                  <label style={labelStyle}>Preview</label>
                  <div className="preview-box">
                    {mediaType === 'video' ? (
                      <video
                        src={previewUrl}
                        controls
                        style={{ width: '100%', maxHeight: '200px', borderRadius: '0.3rem' }}
                      />
                    ) : (
                      <img
                        src={previewUrl}
                        alt="Preview"
                        style={{ width: '100%', maxHeight: '200px', borderRadius: '0.3rem', objectFit: 'cover' }}
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sliders Grid */}
        <div>
          <h3 className="section-title">
            📸 Current Sliders
            <span style={{ fontSize: '0.8rem', background: 'rgba(6,182,212,0.2)', padding: '0.2rem 0.5rem', borderRadius: '12px', marginLeft: '0.5rem' }}>
              {sliders.length}
            </span>
          </h3>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>⏳</div>
              <p style={{ color: '#94a3b8' }}>Loading sliders...</p>
            </div>
          ) : sliders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', background: 'rgba(30,41,59,0.3)', borderRadius: '0.5rem', border: '1px solid rgba(6,182,212,0.2)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📭</div>
              <p style={{ color: '#94a3b8', margin: '0 0 0.5rem 0' }}>No sliders yet</p>
              <small style={{ color: '#94a3b8' }}>Upload your first banner above</small>
            </div>
          ) : (
            <div className="slider-grid">
              {sliders.map(slider => (
                <div key={slider.id} className="slider-card">
                  <div className="slider-preview">
                    {slider.video ? (
                      <video
                        src={getImageUrl(slider.video)}
                        muted
                        autoPlay
                        loop
                        playsInline
                        onError={() => console.error('Video failed to load')}
                      />
                    ) : (
                      <img
                        src={getImageUrl(slider.image)}
                        alt={`Slider ${slider.id}`}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x200?text=Image+Not+Found';
                        }}
                      />
                    )}
                  </div>
                  <div className="slider-info">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                      <small style={{ color: '#94a3b8', fontSize: '0.75rem' }}>
                        ID: {slider.id}
                      </small>
                      <button
                        style={{ ...btnDanger, fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}
                        onClick={() => deleteSlider(slider.id)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                    {slider.button_link && (
                      <a
                        href={slider.button_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="slider-link"
                      >
                        {slider.button_link}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}