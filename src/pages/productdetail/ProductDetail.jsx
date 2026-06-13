import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { getImageUrl } from '../../utils/imageHelper';
import { calculateDiscount, calculateSavings } from '../../utils/priceHelper';
import { API_BASE_URL } from '../../config/api';

const slugify = (text) => {
  if (!text) return '';
  return text.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
};

const inferCategoryFromProductName = (name = '') => {
  const n = name.toLowerCase();
  if (/bulb|light|led|panel|downlight/.test(n)) return { label: 'Bulbs', slug: 'bulbs' };
  if (/switch|dimmer|regulator|bell|circuit breaker/.test(n)) return { label: 'Switches', slug: 'switches' };
  if (/plug|socket|extension|power strip|surge protector/.test(n)) return { label: 'Plugs', slug: 'plugs' };
  if (/wire|cable|conductor/.test(n)) return { label: 'Wires', slug: 'wires' };
  if (/safety|rccb|elcb|mcb/.test(n)) return { label: 'Safety', slug: 'safety' };
  if (/fan/.test(n)) return { label: 'Fans', slug: 'fans' };
  if (/water|heater|geyser/.test(n)) return { label: 'Water Heaters', slug: 'water-heaters' };
  if (/smart|wifi|home/.test(n)) return { label: 'Smart Devices', slug: 'smart-devices' };
  return { label: 'Uncategorized', slug: 'uncategorized' };
};

// ─── Star Rating Component ───────────────────────────────────────────────────
function StarRating({ value, onChange, size = 28 }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1,2,3,4,5].map(s => (
        <span
          key={s}
          onClick={() => onChange && onChange(s)}
          onMouseEnter={() => onChange && setHovered(s)}
          onMouseLeave={() => onChange && setHovered(0)}
          style={{
            fontSize: size,
            cursor: onChange ? 'pointer' : 'default',
            color: s <= (hovered || value) ? '#f59e0b' : '#d1d5db',
            transition: 'color .15s',
            lineHeight: 1,
          }}
        >★</span>
      ))}
    </div>
  );
}

// ─── Single Review Card ──────────────────────────────────────────────────────
function ReviewCard({ review }) {
  const [imgOpen, setImgOpen] = useState(null);
  return (
    <div style={{
      background: '#fff', border: '1px solid #e9ecef', borderRadius: 12,
      padding: '1.25rem', boxShadow: '0 2px 8px rgba(0,0,0,.05)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 42, height: 42, borderRadius: '50%',
            background: 'linear-gradient(135deg,#1f3a87,#0ba0cd)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 800, fontSize: 18, flexShrink: 0,
          }}>
            {(review.name || 'A')[0].toUpperCase()}
          </div>
          <div>
            <div style={{ fontWeight: 700, color: '#1f3a87', fontSize: 15 }}>{review.name || 'Anonymous'}</div>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>{review.date}</div>
          </div>
        </div>
        <StarRating value={review.rating} size={20} />
      </div>

      {review.title && (
        <div style={{ fontWeight: 700, color: '#0f172a', marginTop: 12, fontSize: 15 }}>{review.title}</div>
      )}
      {review.comment && (
        <p style={{ color: '#555', marginTop: 6, lineHeight: 1.65, fontSize: 14, margin: '8px 0 0' }}>{review.comment}</p>
      )}

      {review.photos?.length > 0 && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
          {review.photos.map((src, i) => (
            <div key={i} onClick={() => setImgOpen(src)}
              style={{ width: 72, height: 72, borderRadius: 8, overflow: 'hidden', cursor: 'zoom-in', border: '1.5px solid #e2e8f0', flexShrink: 0 }}>
              <img src={src} alt="review" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </div>
      )}

      {review.verified && (
        <div style={{ marginTop: 10, fontSize: 12, color: '#16a34a', fontWeight: 600 }}>✓ Verified Purchase</div>
      )}

      {imgOpen && (
        <div onClick={() => setImgOpen(null)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.9)', zIndex: 999999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src={imgOpen} alt="" style={{ maxWidth: '90vw', maxHeight: '88vh', objectFit: 'contain', borderRadius: 8 }} />
          <button onClick={() => setImgOpen(null)}
            style={{ position: 'fixed', top: 18, right: 22, background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', fontSize: 24, width: 46, height: 46, borderRadius: '50%', cursor: 'pointer' }}>✕</button>
        </div>
      )}
    </div>
  );
}

// ─── Review Form ─────────────────────────────────────────────────────────────
function ReviewForm({ productId, onSubmitted }) {
  const [rating, setRating]     = useState(0);
  const [name, setName]         = useState('');
  const [title, setTitle]       = useState('');
  const [comment, setComment]   = useState('');
  const [photos, setPhotos]     = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]       = useState('');
  const fileRef = useRef(null);

  const handlePhotos = (e) => {
    const files = Array.from(e.target.files).slice(0, 5);
    files.forEach(f => {
      const reader = new FileReader();
      reader.onload = ev => setPhotos(p => [...p, ev.target.result].slice(0, 5));
      reader.readAsDataURL(f);
    });
  };

  const removePhoto = (i) => setPhotos(p => p.filter((_, idx) => idx !== i));

  const handleSubmit = async () => {
    if (!rating) { setError('Please select a star rating.'); return; }
    if (!comment.trim()) { setError('Please write a review comment.'); return; }
    setError('');
    setSubmitting(true);
    try {
      const payload = {
        product_id: productId,
        rating,
        name: name.trim() || 'Anonymous',
        title: title.trim(),
        comment: comment.trim(),
        photos,
      };
      try {
        const res = await fetch(`${API_BASE_URL}/reviews.php`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch {}

      const localReview = {
        ...payload,
        id: Date.now(),
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        verified: false,
      };
      onSubmitted(localReview);
      setRating(0); setName(''); setTitle(''); setComment(''); setPhotos([]);
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    width: '100%', padding: '10px 14px', border: '2px solid #cbd5e1',
    borderRadius: 8, fontSize: 14, outline: 'none', boxSizing: 'border-box', background: '#fff',
  };

  return (
    <div style={{ background: 'linear-gradient(135deg,#f0f9ff,#e0f2fe)', border: '1.5px solid #bae6fd', borderRadius: 14, padding: '1.75rem' }}>
      <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1f3a87', marginBottom: '1.25rem' }}>✍️ Write a Review</h3>

      {/* Star picker */}
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', fontWeight: 700, color: '#334155', fontSize: 13, marginBottom: 6, textTransform: 'uppercase', letterSpacing: .5 }}>Your Rating *</label>
        <StarRating value={rating} onChange={setRating} size={36} />
        {rating > 0 && (
          <div style={{ fontSize: 13, color: '#0ba0cd', marginTop: 4, fontWeight: 600 }}>
            {['', '⭐ Poor', '⭐⭐ Fair', '⭐⭐⭐ Good', '⭐⭐⭐⭐ Very Good', '⭐⭐⭐⭐⭐ Excellent!'][rating]}
          </div>
        )}
      </div>

      {/* Name */}
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', fontWeight: 700, color: '#334155', fontSize: 13, marginBottom: 6, textTransform: 'uppercase', letterSpacing: .5 }}>Your Name</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Rahul Sharma" style={inputStyle}
          onFocus={e => e.target.style.borderColor = '#0ba0cd'} onBlur={e => e.target.style.borderColor = '#cbd5e1'} />
      </div>

      {/* Title */}
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', fontWeight: 700, color: '#334155', fontSize: 13, marginBottom: 6, textTransform: 'uppercase', letterSpacing: .5 }}>Review Title</label>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Great product!" style={inputStyle}
          onFocus={e => e.target.style.borderColor = '#0ba0cd'} onBlur={e => e.target.style.borderColor = '#cbd5e1'} />
      </div>

      {/* Comment */}
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', fontWeight: 700, color: '#334155', fontSize: 13, marginBottom: 6, textTransform: 'uppercase', letterSpacing: .5 }}>Your Review *</label>
        <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Share your experience with this product..." rows={4}
          style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
          onFocus={e => e.target.style.borderColor = '#0ba0cd'} onBlur={e => e.target.style.borderColor = '#cbd5e1'} />
      </div>

      {/* Photo upload */}
      <div style={{ marginBottom: '1.25rem' }}>
        <label style={{ display: 'block', fontWeight: 700, color: '#334155', fontSize: 13, marginBottom: 6, textTransform: 'uppercase', letterSpacing: .5 }}>Add Photos (max 5)</label>
        <div onClick={() => fileRef.current?.click()}
          style={{ border: '2px dashed #0ba0cd', borderRadius: 10, padding: '16px 20px', textAlign: 'center', cursor: 'pointer', background: '#fff', color: '#0ba0cd', fontWeight: 600, fontSize: 14, transition: 'background .2s' }}
          onMouseEnter={e => e.currentTarget.style.background = '#e0f2fe'}
          onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
          📷 Click to upload photos
          <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 400, marginTop: 4 }}>JPG, PNG, WEBP · Max 5 photos</div>
        </div>
        <input ref={fileRef} type="file" accept="image/*" multiple style={{ display: 'none' }} onChange={handlePhotos} />

        {photos.length > 0 && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
            {photos.map((src, i) => (
              <div key={i} style={{ position: 'relative', width: 76, height: 76 }}>
                <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8, border: '2px solid #0ba0cd' }} />
                <button onClick={() => removePhoto(i)}
                  style={{ position: 'absolute', top: -8, right: -8, width: 22, height: 22, borderRadius: '50%', background: '#ef4444', border: 'none', color: '#fff', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>×</button>
              </div>
            ))}
          </div>
        )}
      </div>

      {error && <div style={{ color: '#dc2626', fontSize: 13, fontWeight: 600, marginBottom: 12 }}>⚠️ {error}</div>}

      <button onClick={handleSubmit} disabled={submitting}
        style={{ width: '100%', padding: '1rem', background: submitting ? '#94a3b8' : 'linear-gradient(135deg,#1f3a87,#0ba0cd)', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 800, fontSize: 16, cursor: submitting ? 'not-allowed' : 'pointer', transition: 'all .2s', textTransform: 'uppercase', letterSpacing: 1 }}>
        {submitting ? '⏳ Submitting...' : '🚀 Submit Review'}
      </button>
    </div>
  );
}

// ─── Reviews Section ─────────────────────────────────────────────────────────
function ReviewsSection({ productId }) {
  const [reviews, setReviews]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState(0);
  const [sortBy, setSortBy]     = useState('newest');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { fetchReviews(); }, [productId]);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/reviews.php?product_id=${productId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setReviews(data.data.map(r => ({
            ...r,
            photos: r.photos ? (Array.isArray(r.photos) ? r.photos : JSON.parse(r.photos)) : [],
          })));
          setLoading(false);
          return;
        }
      }
    } catch {}
    setReviews([]);
    setLoading(false);
  };

  const handleNewReview = (review) => {
    setReviews(prev => [review, ...prev]);
    setShowForm(false);
  };

  const totalReviews = reviews.length;
  const avgRating    = totalReviews ? (reviews.reduce((s, r) => s + r.rating, 0) / totalReviews).toFixed(1) : 0;
  const ratingCounts = [5,4,3,2,1].map(s => ({ star: s, count: reviews.filter(r => r.rating === s).length }));

  const filtered = reviews
    .filter(r => filter === 0 || r.rating === filter)
    .sort((a, b) => {
      if (sortBy === 'newest')  return b.id - a.id;
      if (sortBy === 'highest') return b.rating - a.rating;
      if (sortBy === 'lowest')  return a.rating - b.rating;
      if (sortBy === 'photos')  return (b.photos?.length || 0) - (a.photos?.length || 0);
      return 0;
    });

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1f3a87', margin: 0 }}>⭐ Customer Reviews</h2>
        <button onClick={() => setShowForm(f => !f)}
          style={{ padding: '10px 22px', background: showForm ? '#64748b' : 'linear-gradient(135deg,#1f3a87,#0ba0cd)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>
          {showForm ? '✕ Cancel' : '✍️ Write a Review'}
        </button>
      </div>

      {showForm && (
        <div style={{ marginBottom: '2rem' }}>
          <ReviewForm productId={productId} onSubmitted={handleNewReview} />
        </div>
      )}

      {/* Rating Summary */}
      {totalReviews > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '2rem', background: '#f8fafc', borderRadius: 14, padding: '1.5rem', marginBottom: '1.5rem', alignItems: 'center' }}>
          <div style={{ textAlign: 'center', minWidth: 120 }}>
            <div style={{ fontSize: '4rem', fontWeight: 900, color: '#1f3a87', lineHeight: 1 }}>{avgRating}</div>
            <StarRating value={Math.round(avgRating)} size={22} />
            <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>{totalReviews} review{totalReviews > 1 ? 's' : ''}</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {ratingCounts.map(({ star, count }) => {
              const pct = totalReviews ? Math.round((count / totalReviews) * 100) : 0;
              return (
                <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
                  onClick={() => setFilter(f => f === star ? 0 : star)}>
                  <span style={{ fontSize: 13, color: '#64748b', width: 40, flexShrink: 0 }}>{star} ★</span>
                  <div style={{ flex: 1, height: 10, background: '#e2e8f0', borderRadius: 20, overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: filter === star ? '#1f3a87' : '#f59e0b', borderRadius: 20, transition: 'width .4s' }} />
                  </div>
                  <span style={{ fontSize: 13, color: '#94a3b8', width: 28, flexShrink: 0 }}>{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Filter + Sort */}
      {totalReviews > 0 && (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[0,5,4,3,2,1].map(s => (
              <button key={s} onClick={() => setFilter(s)}
                style={{ padding: '5px 14px', borderRadius: 20, border: '1.5px solid', borderColor: filter === s ? '#0ba0cd' : '#e2e8f0', background: filter === s ? '#e0f2fe' : '#fff', color: filter === s ? '#0369a1' : '#64748b', fontWeight: 600, cursor: 'pointer', fontSize: 13 }}>
                {s === 0 ? 'All' : `${s} ★`}
              </button>
            ))}
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            style={{ marginLeft: 'auto', padding: '6px 12px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 13, color: '#334155', cursor: 'pointer', background: '#fff' }}>
            <option value="newest">Newest First</option>
            <option value="highest">Highest Rating</option>
            <option value="lowest">Lowest Rating</option>
            <option value="photos">With Photos</option>
          </select>
        </div>
      )}

      {/* Reviews list */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>Loading reviews...</div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', background: '#f8fafc', borderRadius: 14 }}>
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>💬</div>
          <div style={{ color: '#64748b', fontWeight: 600, fontSize: 16 }}>
            {totalReviews === 0 ? 'No reviews yet. Be the first to review!' : 'No reviews match this filter.'}
          </div>
          {totalReviews === 0 && (
            <button onClick={() => setShowForm(true)}
              style={{ marginTop: 16, padding: '10px 24px', background: 'linear-gradient(135deg,#1f3a87,#0ba0cd)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>
              ✍️ Write First Review
            </button>
          )}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filtered.map(r => <ReviewCard key={r.id} review={r} />)}
        </div>
      )}
    </div>
  );
}

// ─── Main ProductDetail ───────────────────────────────────────────────────────
export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct]                   = useState(null);
  const [relatedProducts, setRelatedProducts]   = useState([]);
  const [categoryLabel, setCategoryLabel]       = useState('');
  const [categorySlug, setCategorySlug]         = useState('');
  const [loading, setLoading]                   = useState(true);
  const [error, setError]                       = useState(null);
  const [selectedImage, setSelectedImage]       = useState(0);
  const [quantity, setQuantity]                 = useState(1);
  const [selectedVariants, setSelectedVariants] = useState({});
  const [selectedVariation, setSelectedVariation] = useState(null);
  const [basePrice, setBasePrice]               = useState(null);
  const [zoom, setZoom]                         = useState(false);
  const [zoomPos, setZoomPos]                   = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen]         = useState(false);
  const [lightboxIndex, setLightboxIndex]       = useState(0);
  const [lbZoom, setLbZoom]                     = useState(false);
  const [lbLens, setLbLens]                     = useState({ x: 0, y: 0, visible: false });
  const [lbImageSize, setLbImageSize]           = useState({ width: 0, height: 0 });
  const imgRef = useRef(null);
  const lbImgRef = useRef(null);

  useEffect(() => { if (id) fetchProduct(); }, [id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const h = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft')  setLightboxIndex(i => (i - 1 + productImages.length) % productImages.length);
      if (e.key === 'ArrowRight') setLightboxIndex(i => (i + 1) % productImages.length);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [lightboxOpen]);

  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxOpen]);

  const fetchProduct = async () => {
    setLoading(true); setError(null); setProduct(null);
    try {
      const numericId = parseInt(id, 10);
      let r;

      if (!Number.isNaN(numericId) && numericId > 0) {
        r = await fetch(`${API_BASE_URL}/products.php?id=${numericId}`);
      } else {
        r = await fetch(`${API_BASE_URL}/products.php?limit=200`);
      }

      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data = await r.json();

      let p = null;
      if (data.success && data.data) {
        if (Array.isArray(data.data)) {
          // Search by ID first, then by slug, then by seo_url
          p = data.data.find(prod => 
            prod.id === numericId || 
            prod.slug === id || 
            prod.slug === String(id) ||
            prod.seo_url === id ||
            prod.seo_url === String(id)
          );
        } else {
          p = data.data;
        }
      }

      if (p) {
        // If we found product by slug (not by ID), fetch full details by ID to get images array
        if (isNaN(numericId) || numericId <= 0) {
          try {
            const fullR = await fetch(`${API_BASE_URL}/products.php?id=${p.id}`);
            if (fullR.ok) {
              const fullData = await fullR.json();
              if (fullData.success && fullData.data) {
                p = fullData.data;
              }
            }
          } catch (e) {
            // Continue with partial product data
          }
        }

        setProduct(p);
        setSelectedImage(0);
        setBasePrice(parseFloat(p.price) || 0);
        setQuantity(1);

        // Parse images for initial check
        let hasImages = false;
        if (p.images) {
          try {
            const imgs = typeof p.images === 'string' ? JSON.parse(p.images) : p.images;
            hasImages = Array.isArray(imgs) && imgs.length > 0;
          } catch (e) {
            hasImages = false;
          }
        }

        if (!hasImages && !p.image && Array.isArray(p.variations) && p.variations.length > 0) {
          const firstVariation = p.variations[0];
          setSelectedVariation(firstVariation);
          const defaultSelection = {};
          ['color', 'size', 'title'].forEach(key => {
            if (firstVariation[key]) defaultSelection[key] = firstVariation[key];
          });
          setSelectedVariants(defaultSelection);
          if (firstVariation.price) setBasePrice(parseFloat(firstVariation.price));
        }

        let resolvedCategoryName = p.category_name || p.category || p.categoryName || 'Uncategorized';
        let resolvedCategorySlug = p.category_slug || p.categorySlug || '';

        if ((!resolvedCategoryName || resolvedCategoryName === 'Uncategorized') && p.category_id) {
          try {
            const catR = await fetch(`${API_BASE_URL}/categories.php`);
            const catD = await catR.json();
            if (catD.success && Array.isArray(catD.data)) {
              const matchCat = catD.data.find(c => c.id === p.category_id || String(c.id) === String(p.category_id) || c.slug === p.category_slug);
              if (matchCat) {
                resolvedCategoryName = matchCat.name || resolvedCategoryName;
                resolvedCategorySlug = matchCat.slug || resolvedCategorySlug || slugify(matchCat.name);
              }
            }
          } catch (err) {
            // ignore category fetch errors
          }
        }

        if (!resolvedCategoryName || resolvedCategoryName === 'Uncategorized') {
          const infer = inferCategoryFromProductName(p.name);
          resolvedCategoryName = infer.label;
          resolvedCategorySlug = resolvedCategorySlug || infer.slug;
        }

        if (!resolvedCategorySlug) {
          resolvedCategorySlug = slugify(resolvedCategoryName);
        }

        setCategoryLabel(resolvedCategoryName);
        setCategorySlug(resolvedCategorySlug);

        let relIds = [];
        try { relIds = p.related_products ? (Array.isArray(p.related_products) ? p.related_products : JSON.parse(p.related_products)) : []; } catch (e) { }
        relIds = relIds.map(x => String(typeof x === 'object' ? x.id : x)).filter(Boolean);

        if (relIds.length > 0) {
          const allR = await fetch(`${API_BASE_URL}/products.php?limit=200`);
          const allD = await allR.json();
          if (allD.success) {
            const filtered = allD.data.filter(x => relIds.includes(String(x.id)) && String(x.id) !== String(p.id));
            setRelatedProducts(filtered);
          }
        } else {
          const allR = await fetch(`${API_BASE_URL}/products.php?limit=20`);
          const allD = await allR.json();
          if (allD.success) setRelatedProducts(allD.data.filter(x => x.id !== p.id && x.category_id === p.category_id).slice(0, 8));
        }
      } else { setError(data.message || 'Product not found'); }
    } catch (e) { setError('Failed: ' + e.message); }
    finally { setLoading(false); }
  };

  const displayName = selectedVariation?.title || product?.name || '';
  const unitPrice  = selectedVariation?.price ? parseFloat(selectedVariation.price) : (basePrice || 0);
  const totalPrice = (unitPrice * quantity).toFixed(2);
  const changeQty  = (delta) => setQuantity(q => Math.max(1, Math.min(product?.stock || 99, q + delta)));

  const selectVariation = (variation) => {
    setSelectedVariation(variation);
    const next = {};
    ['color', 'size', 'title'].forEach(key => {
      if (variation[key]) next[key] = variation[key];
    });
    setSelectedVariants(next);
    if (variation.price) setBasePrice(parseFloat(variation.price));
  };

  const handleVariantChange = (type, value) => {
    const next = { ...selectedVariants, [type]: value };
    setSelectedVariants(next);
    if (product?.variations?.length > 0) {
      const match = product.variations.find(v => Object.keys(next).every(k => v[k]?.toString().toLowerCase() === next[k]?.toString().toLowerCase()));
      if (match) setSelectedVariation(match);
    }
  };

  const handleMouseMove = (e) => {
    if (!imgRef.current) return;
    const container = imgRef.current;
    const img = container.querySelector('.pd-main-img');
    if (!img) return;

    const containerRect = container.getBoundingClientRect();
    const imgRect = img.getBoundingClientRect();

    // Calculate mouse position relative to the actual image
    const mouseX = e.clientX - imgRect.left;
    const mouseY = e.clientY - imgRect.top;

    // Ensure mouse is within image bounds
    const clampedX = Math.max(0, Math.min(imgRect.width, mouseX));
    const clampedY = Math.max(0, Math.min(imgRect.height, mouseY));

    // Convert to percentage
    const xPercent = (clampedX / imgRect.width) * 100;
    const yPercent = (clampedY / imgRect.height) * 100;

    setZoomPos({ x: xPercent, y: yPercent });
  };

  const handleLbMouseMove = (e) => {
    if (!lbZoom) return; // Only show magnifier if zoomed
    const target = e.currentTarget;
    if (!target) return;
    const container = target.parentElement; // The relative positioned container
    const containerRect = container.getBoundingClientRect();
    const imageRect = target.getBoundingClientRect();

    // Calculate mouse position relative to the container
    const mouseX = e.clientX - containerRect.left;
    const mouseY = e.clientY - containerRect.top;

    // Ensure mouse is within container bounds
    const x = Math.max(0, Math.min(containerRect.width, mouseX));
    const y = Math.max(0, Math.min(containerRect.height, mouseY));

    const lensW = 240;
    const lensH = 160;
    // Allow lens to move more freely but keep it mostly visible
    const left = Math.max(-lensW/2, Math.min(containerRect.width - lensW/2, x - lensW / 2));
    const top = Math.max(-lensH/2, Math.min(containerRect.height - lensH/2, y - lensH / 2));

    setLbLens({ x, y, left, top, visible: true, containerWidth: containerRect.width, containerHeight: containerRect.height });
    setLbImageSize({ width: imageRect.width, height: imageRect.height });
  };

  const handleLbMouseLeave = () => {
    setLbLens(prev => ({ ...prev, visible: false }));
  };

  const handleMainImageDoubleClick = () => {
    setZoom(!zoom);
  };

  const handleLbImageDoubleClick = (e) => {
    e.stopPropagation();
    setLbZoom(!lbZoom);
    if (!lbZoom) {
      // Reset lens position when entering zoom
      setLbLens({ x: 0, y: 0, visible: false });
    }
  };

  const addToCart = () => {
    // ✅ Removed login check - add directly to cart now
    // Login check ab Checkout pe hoga
    const cartItem = {
      product_id: product.id,
      name: selectedVariation?.title ? `${product.name} - ${selectedVariation.title}` : product.name,
      price: unitPrice,
      quantity,
      image: (selectedVariation?.image) || (product.images?.[0] || product.image),
      variants: selectedVariants,
      sku: product.sku
    };
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const idx = cart.findIndex(x => x.product_id === product.id);
    if (idx >= 0) cart[idx].quantity += quantity; else cart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('✅ Product added to cart!');
  };

  const buyNow = () => {
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true' || localStorage.getItem('userId');
    if (!isLoggedIn) { alert('⚠️ Please log in first!'); window.location.href = '/login'; return; }
    const cartItem = {
      product_id: product.id,
      name: selectedVariation?.title ? `${product.name} - ${selectedVariation.title}` : product.name,
      price: unitPrice,
      quantity,
      image: (selectedVariation?.image) || (product.images?.[0] || product.image),
      variants: selectedVariants,
      sku: product.sku
    };
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const idx = cart.findIndex(x => x.product_id === product.id);
    if (idx >= 0) cart[idx].quantity += quantity; else cart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(cart));
    navigate('/checkout');
  };

  const getSpecifications = (p) => {
    const specMap = [
      { label: 'Operation Mode',    key: 'operation_mode',    icon: '⚡' },
      { label: 'Current Rating',    key: 'current_rating',    icon: '🔌' },
      { label: 'Operating Voltage', key: 'operating_voltage', icon: '⚡' },
      { label: 'Connector Type',    key: 'connector_type',    icon: '🔧' },
      { label: 'Power',             key: 'power',             icon: '💡' },
      { label: 'Material',          key: 'material',          icon: '🧱' },
      { label: 'Weight',            key: 'weight',            icon: '⚖️' },
      { label: 'Dimensions',        key: 'dimensions',        icon: '📐' },
      { label: 'SKU',               key: 'sku',               icon: '🏷️' },
      { label: 'Brand',             key: 'brand_name',        icon: '🏢' },
      { label: 'Category',          key: 'category_name',     icon: '📁' },
      { label: 'Subcategory',       key: 'subcategory_name',  icon: '📂' },
    ];
    return specMap.filter(s => p[s.key]).map(s => ({ ...s, value: p[s.key] }));
  };

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', background: '#f8f9fa' }}>
      <div style={{ fontSize: '4rem', animation: 'spin 1s linear infinite' }}>⏳</div>
      <p style={{ color: '#666', marginTop: '1rem' }}>Loading product...</p>
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
  if (error || !product) return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', textAlign: 'center', padding: '2rem', background: '#f8f9fa' }}>
      <div style={{ fontSize: '5rem' }}>⚠️</div>
      <h3 style={{ color: '#2c3e50', margin: '1rem 0' }}>Product Not Found</h3>
      <p style={{ color: '#666', marginBottom: '2rem' }}>{error}</p>
      <button style={{ padding: '1rem 2rem', background: '#0ba0cd', color: '#fff', border: 'none', borderRadius: '.5rem', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => navigate('/shop')}>← Back to Shop</button>
    </div>
  );

  // Parse images - handle both array and JSON string formats
  let parsedImages = [];
  if (product.images) {
    try {
      if (typeof product.images === 'string') {
        parsedImages = JSON.parse(product.images);
      } else if (Array.isArray(product.images)) {
        parsedImages = product.images;
      }
    } catch (e) {
      parsedImages = [];
    }
  }

  const productImages = [];
  if (selectedVariation?.image) productImages.push(getImageUrl(selectedVariation.image));
  if (Array.isArray(parsedImages) && parsedImages.length > 0) {
    parsedImages.forEach(img => { 
      if (img) {
        const u = getImageUrl(img); 
        if (u && !productImages.includes(u)) productImages.push(u); 
      }
    });
  }
  if (productImages.length === 0 && product.image) { 
    const u = getImageUrl(product.image); 
    if (u && !productImages.includes(u)) productImages.push(u); 
  }
  if (!productImages.length) productImages.push('https://via.placeholder.com/500?text=No+Image');

  const getPrimaryImage = () => productImages[selectedImage] || productImages[0];
  const specs    = getSpecifications(product);
  // Use variation's old_price if available, otherwise use product's old_price
  const oldPrice = selectedVariation?.old_price || product.old_price || product.compare_price;
  const discount = oldPrice && unitPrice ? Math.round((1 - unitPrice / oldPrice) * 100) : (product.discount_percentage || 0);

  return (
    <div style={{ background: '#f8f9fa', padding: '2rem 1rem', minHeight: '100vh' }}>
      {/* SEO Meta Tags */}
      <Helmet>
        <title>{product?.meta_title || product?.name || 'Product Details'} | ElectriFit</title>
        <meta name="description" content={product?.meta_description || product?.short_description || 'High-quality electrical products'} />
        <meta name="keywords" content={product?.meta_keywords || product?.name} />
        <meta property="og:title" content={product?.meta_title || product?.name} />
        <meta property="og:description" content={product?.meta_description || product?.short_description || 'High-quality electrical products'} />
        <meta property="og:image" content={productImages[0] || 'https://via.placeholder.com/1200x630?text=ElectriFit'} />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={typeof window !== 'undefined' ? window.location.href : ''} />
        {product?.seo_url && <link rel="canonical" href={`${typeof window !== 'undefined' ? window.location.origin : ''}/product/${product?.seo_url || product?.slug || product?.id}`} />}
      </Helmet>

      <style>{`
        .pd-img-box{position:relative;overflow:hidden;border-radius:.75rem;border:1px solid #e9ecef;background:#fff;aspect-ratio:1;min-height:400px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.05);}
        .pd-main-img{max-width:100%;max-height:100%;object-fit:contain;border-radius:.5rem;transition:transform .15s ease;display:block;cursor:zoom-in;user-select:none;}
        .pd-img-box.is-zoom .pd-main-img{transform:scale(1.8);transform-origin:var(--ox) var(--oy);cursor:zoom-out;}
        .pd-zoom-hint{position:absolute;bottom:10px;right:12px;background:rgba(0,0,0,.45);color:#fff;font-size:11px;padding:4px 10px;border-radius:20px;pointer-events:none;white-space:nowrap;}
        .pd-img-box.is-zoom .pd-zoom-hint{opacity:0;}
        .pd-thumb{border:2px solid #e9ecef;border-radius:.5rem;cursor:pointer;aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:#f8f9fa;transition:all .2s;overflow:hidden;padding:.4rem;}
        .pd-thumb:hover,.pd-thumb.active{border-color:#0ba0cd;box-shadow:0 0 0 3px rgba(11,160,205,.2);}
        .pd-thumb img{max-width:100%;max-height:100%;object-fit:contain;}
        .pd-lb{position:fixed;inset:0;background:rgba(0,0,0,.93);z-index:99999;display:flex;align-items:center;justify-content:center;animation:lbf .2s ease;}
        @keyframes lbf{from{opacity:0}to{opacity:1}}
        .pd-lb-img{max-width:88vw;max-height:82vh;object-fit:contain;border-radius:6px;box-shadow:0 20px 60px rgba(0,0,0,.5);animation:lbz .2s ease;user-select:none;transition:transform .15s ease;cursor:zoom-in;}
        .pd-lb-img.lb-zoomed{cursor:zoom-out;}
        .pd-lb-img-hint{position:absolute;bottom:8px;right:12px;background:rgba(0,0,0,.5);padding:4px 10px;border-radius:16px;color:#fff;font-size:12px;pointer-events:none;}
        .pd-lb-lens{position:absolute;width:240px;height:160px;border:2px solid rgba(255,255,255,0.85);box-shadow:0 12px 30px rgba(0,0,0,.4);background-repeat:no-repeat;border-radius:12px;pointer-events:none;}
        @keyframes lbz{from{transform:scale(.88);opacity:0}to{transform:scale(1);opacity:1}}
        .pd-lb-x{position:fixed;top:18px;right:22px;background:rgba(255,255,255,.14);border:none;color:#fff;font-size:26px;cursor:pointer;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;z-index:100000;}
        .pd-lb-x:hover{background:rgba(255,255,255,.28);}
        .pd-lb-arr{position:fixed;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.14);border:none;color:#fff;font-size:28px;cursor:pointer;width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;z-index:100000;}
        .pd-lb-arr:hover{background:rgba(255,255,255,.28);}
        .pd-lb-prev{left:16px;} .pd-lb-next{right:16px;}
        .pd-lb-ctr{position:fixed;bottom:80px;left:50%;transform:translateX(-50%);color:rgba(255,255,255,.55);font-size:13px;z-index:100000;}
        .pd-lb-thumbs{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);display:flex;gap:8px;z-index:100000;max-width:90vw;overflow-x:auto;}
        .pd-lb-th{width:52px;height:52px;border-radius:6px;overflow:hidden;cursor:pointer;border:2px solid transparent;opacity:.55;transition:all .2s;flex-shrink:0;}
        .pd-lb-th.active{border-color:#0ba0cd;opacity:1;}
        .pd-lb-th img{width:100%;height:100%;object-fit:cover;}
        .pd-specs-tbl{width:100%;border-collapse:collapse;}
        .pd-specs-tbl tr:nth-child(even) td{background:#f8fafc;}
        .pd-specs-tbl td{padding:11px 16px;border-bottom:1px solid #f1f5f9;font-size:14px;vertical-align:middle;}
        .pd-specs-tbl td:first-child{color:#64748b;font-weight:600;width:44%;white-space:nowrap;}
        .pd-specs-tbl td:last-child{color:#0f172a;font-weight:700;}
        .pd-specs-tbl tr:last-child td{border-bottom:none;}
        .pd-price-live{display:inline-flex;align-items:baseline;gap:6px;flex-wrap:wrap;}
        .pd-total-tag{background:linear-gradient(135deg,#1f3a87,#0ba0cd);color:#fff;font-size:12px;padding:3px 10px;border-radius:20px;font-weight:700;margin-left:4px;}
        .pd-qty-wrap{display:inline-flex;align-items:center;border:2px solid #0ba0cd;border-radius:.5rem;overflow:hidden;background:#fff;}
        .pd-qty-btn{padding:.6rem 1rem;border:none;background:#f8f9fa;cursor:pointer;font-size:1.1rem;color:#1f3a87;font-weight:bold;transition:all .2s;user-select:none;}
        .pd-qty-btn:hover{background:#0ba0cd;color:#fff;}
        .pd-qty-val{width:56px;border:none;outline:none;text-align:center;font-weight:bold;font-size:1rem;color:#1f3a87;padding:.6rem;}
        .pd-related-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1.5rem;margin-top:1.5rem;}
        .pd-rel-card{background:#fff;border-radius:.75rem;padding:1.25rem;box-shadow:0 2px 8px rgba(0,0,0,.08);cursor:pointer;transition:all .3s;border:1px solid #e9ecef;display:flex;flex-direction:column;}
        .pd-rel-card:hover{transform:translateY(-6px);border-color:#0ba0cd;box-shadow:0 8px 24px rgba(11,160,205,.2);}
        @media(max-width:768px){.pd-main-grid{grid-template-columns:1fr!important;}.pd-related-grid{grid-template-columns:repeat(2,1fr)!important;}}
        @media(max-width:480px){.pd-related-grid{grid-template-columns:1fr!important;}}
      `}</style>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="pd-lb" onClick={() => setLightboxOpen(false)}>
          <button className="pd-lb-x" onClick={() => setLightboxOpen(false)}>✕</button>
          {productImages.length > 1 && (
            <>
              <button className="pd-lb-arr pd-lb-prev" onClick={e => { e.stopPropagation(); setLightboxIndex(i => (i - 1 + productImages.length) % productImages.length); }}>‹</button>
              <button className="pd-lb-arr pd-lb-next" onClick={e => { e.stopPropagation(); setLightboxIndex(i => (i + 1) % productImages.length); }}>›</button>
            </>
          )}
          <div style={{ position: 'relative' }} onClick={e => e.stopPropagation()}>
            <img
              className={`pd-lb-img${lbZoom ? ' lb-zoomed' : ''}`}
              src={productImages[lightboxIndex]}
              alt={product.name}
              onError={e => e.target.src = 'https://via.placeholder.com/800?text=Error'}
              onMouseMove={handleLbMouseMove}
              onMouseEnter={() => lbZoom && setLbLens(prev => ({ ...prev, visible: true }))}
              onMouseLeave={handleLbMouseLeave}
              onDoubleClick={handleLbImageDoubleClick}
              style={{ transform: lbZoom ? 'scale(2.0)' : 'scale(1)', transformOrigin: 'center center' }}
              ref={lbImgRef}
            />

            {lbZoom && lbLens.visible && (
              <div
                className="pd-lb-lens"
                style={{
                  left: `${lbLens.left}px`,
                  top: `${lbLens.top}px`,
                  backgroundImage: `url(${productImages[lightboxIndex]})`,
                  backgroundSize: `${lbImageSize.width * 2.0}px ${lbImageSize.height * 2.0}px`,
                  backgroundPosition: (() => {
                    // Calculate image offset in container (assuming centered)
                    const imageOffsetX = (lbLens.containerWidth - lbImageSize.width) / 2;
                    const imageOffsetY = (lbLens.containerHeight - lbImageSize.height) / 2;
                    
                    // Mouse position relative to image (unconstrained)
                    const relativeX = lbLens.x - imageOffsetX;
                    const relativeY = lbLens.y - imageOffsetY;
                    
                    // Allow background to pan beyond image bounds for full exploration
                    return `${-relativeX * 2.0 + 120}px ${-relativeY * 2.0 + 80}px`;
                  })(),
                }}
              />
            )}

            {!lbZoom && <div className="pd-lb-img-hint">🔍 Double-click to zoom, then hover to magnify</div>}
            {lbZoom && !lbLens.visible && <div className="pd-lb-img-hint">🔍 Hover to magnify · Double-click to exit zoom</div>}
          </div>
          <div className="pd-lb-ctr">{lightboxIndex + 1} / {productImages.length}</div>
          {productImages.length > 1 && (
            <div className="pd-lb-thumbs" onClick={e => e.stopPropagation()}>
              {productImages.map((img, i) => (
                <div key={i} className={`pd-lb-th${i === lightboxIndex ? ' active' : ''}`} onClick={() => setLightboxIndex(i)}>
                  <img src={img} alt="" onError={e => e.target.src = 'https://via.placeholder.com/52'} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Breadcrumb */}
        <div style={{ padding: '1rem 0', marginBottom: '1.5rem', fontSize: '.9rem', color: '#666', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '.5rem' }}>
          <div>
            <span onClick={() => navigate('/')} style={{ cursor: 'pointer', color: '#0ba0cd' }}>Home</span>
            <span style={{ margin: '0 .5rem' }}>→</span>
            <span onClick={() => navigate('/shop')} style={{ cursor: 'pointer', color: '#0ba0cd' }}>Shop</span>
            {product.category_name && <><span style={{ margin: '0 .5rem' }}>→</span><span style={{ cursor: 'pointer', color: '#0ba0cd' }} onClick={() => navigate(`/shop?category=${product.category_slug || product.category_name}`)}>{product.category_name}</span></>}
            <span style={{ margin: '0 .5rem' }}>→</span>
            <span style={{ color: '#333', fontWeight: 500 }}>{product.name}</span>
          </div>
          {product.category_name && (
            <span style={{ background: 'linear-gradient(135deg,#1f3a87,#0ba0cd)', color: '#fff', padding: '.35rem .8rem', borderRadius: '1rem', fontSize: '.75rem', fontWeight: 700, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
              {product.category_name}
            </span>
          )}
          {product.subcategory_id && product.subcategory_name && (
            <span style={{ background: 'linear-gradient(135deg,#0f766e,#38bdf8)', color: '#fff', padding: '.35rem .8rem', borderRadius: '1rem', fontSize: '.75rem', fontWeight: 700, textTransform: 'uppercase', whiteSpace: 'nowrap', marginLeft: '.5rem' }}>
              {product.subcategory_name}
            </span>
          )}
        </div>

        {/* Main grid */}
        <div className="pd-main-grid" style={{ background: '#fff', borderRadius: '.75rem', boxShadow: '0 2px 8px rgba(0,0,0,.06)', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem', padding: '1.5rem', marginBottom: '2rem' }}>

          {/* Images */}
          <div>
            <div ref={imgRef} className={`pd-img-box${zoom ? ' is-zoom' : ''}`} onMouseMove={handleMouseMove}>
              <img className="pd-main-img" src={getPrimaryImage()} alt={product.name}
                onError={e => e.target.src = 'https://via.placeholder.com/500?text=No+Image'}
                onClick={() => { setLightboxIndex(selectedImage); setLightboxOpen(true); }}
                onDoubleClick={handleMainImageDoubleClick}
                style={{ '--ox': `${zoomPos.x}%`, '--oy': `${zoomPos.y}%` }} />
              <div className="pd-zoom-hint">🔍 Double-click to zoom or click to open fullscreen</div>
              {productImages.length > 1 && (
                <>
                  <button onClick={e => { e.stopPropagation(); setSelectedImage(p => p === 0 ? productImages.length - 1 : p - 1); }} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', background: 'rgba(31,58,135,.7)', border: 'none', color: '#fff', width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={e => e.currentTarget.style.background = '#0ba0cd'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(31,58,135,.7)'}>❮</button>
                  <button onClick={e => { e.stopPropagation(); setSelectedImage(p => p === productImages.length - 1 ? 0 : p + 1); }} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'rgba(31,58,135,.7)', border: 'none', color: '#fff', width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={e => e.currentTarget.style.background = '#0ba0cd'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(31,58,135,.7)'}>❯</button>
                </>
              )}
            </div>
            {productImages.length > 1 && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(productImages.length, 5)},1fr)`, gap: '.6rem', marginTop: '.75rem' }}>
                  {productImages.map((img, i) => (
                    <div key={i} className={`pd-thumb${selectedImage === i ? ' active' : ''}`} onClick={() => setSelectedImage(i)}>
                      <img src={img} alt="" onError={e => e.target.src = 'https://via.placeholder.com/72'} />
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 6, textAlign: 'center', fontSize: 11, color: '#666' }}>
                  {selectedImage + 1} / {productImages.length} · <span style={{ color: '#0ba0cd', cursor: 'pointer', fontWeight: 600 }} onClick={() => { setLightboxIndex(selectedImage); setLightboxOpen(true); }}>View Full ↗</span>
                </div>
              </>
            )}
          </div>

          {/* Info */}
          <div>
            {(product.brand_logo || product.brand_name) && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                {product.brand_logo
                  ? <img src={product.brand_logo} alt={product.brand_name} style={{ height: 36, maxWidth: 110, objectFit: 'contain', border: '1px solid #e2e8f0', borderRadius: 6, padding: '4px 8px', background: '#fff' }} onError={e => e.target.style.display = 'none'} />
                  : <span style={{ fontSize: 12, fontWeight: 800, color: '#0ba0cd', textTransform: 'uppercase', letterSpacing: 1, background: '#e0f2fe', padding: '4px 12px', borderRadius: 20 }}>{product.brand_name}</span>}
              </div>
            )}

            <h1 style={{ fontSize: '2.25rem', fontWeight: 700, color: '#1f3a87', marginBottom: '.5rem', lineHeight: 1.3 }}>{displayName}</h1>
            <div style={{ display: 'flex', gap: '.75rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: 12 }}>
              <span style={{ background: product.stock > 0 ? '#d4edda' : '#f8d7da', color: product.stock > 0 ? '#155724' : '#721c24', padding: '.45rem .9rem', borderRadius: '.35rem', fontWeight: 600, fontSize: '.9rem' }}>
                {product.stock > 0 ? '✓ In Stock' : '✕ Out of Stock'}
              </span>
              {selectedVariation?.title && (
                <span style={{ background: '#e0f2fe', color: '#0f172a', padding: '.45rem .9rem', borderRadius: '.35rem', fontWeight: 600, fontSize: '.9rem' }}>
                  Variant: {selectedVariation.title}
                </span>
              )}
              <span style={{ background: '#f0f4f8', padding: '.45rem .9rem', borderRadius: '.35rem', fontSize: '.85rem', color: '#666' }}>SKU: {product.sku}</span>
            </div>

            {product.rating > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <StarRating value={Math.round(product.rating)} size={20} />
                <span style={{ color: '#64748b', fontSize: 13 }}>{product.rating}/5</span>
                {product.review_count > 0 && <span style={{ color: '#94a3b8', fontSize: 12 }}>({product.review_count} reviews)</span>}
              </div>
            )}

            <div style={{ marginBottom: '.75rem', background: 'linear-gradient(135deg,#f0f9ff,#e0f2fe)', borderRadius: 12, padding: '16px 20px' }}>
              <div className="pd-price-live">
                <span style={{ fontSize: '2.5rem', fontWeight: 900, color: '#1f3a87' }}>₹{totalPrice}</span>
                {oldPrice && <span style={{ fontSize: '1.3rem', textDecoration: 'line-through', color: '#999' }}>₹{(parseFloat(oldPrice) * quantity).toFixed(2)}</span>}
                {quantity > 1 && <span className="pd-total-tag">Total for {quantity}</span>}
              </div>
              <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
                ₹{unitPrice.toFixed(2)} per unit
                {discount > 0 && (
                  <span style={{ 
                    marginLeft: 12, 
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
                    color: '#fff', 
                    padding: '4px 10px', 
                    borderRadius: 20, 
                    fontWeight: 700, 
                    fontSize: 12,
                    boxShadow: '0 2px 8px rgba(220, 38, 38, 0.3)'
                  }}>
                    <span style={{fontSize: '13px', fontWeight: 900}}>🎉</span>
                    {discount}% OFF
                  </span>
                )}
              </div>
              {oldPrice && discount > 0 && (
                <div style={{ 
                  color: '#16a34a', 
                  fontSize: 13, 
                  fontWeight: 700, 
                  marginTop: 8,
                  background: '#dcfce7',
                  padding: '8px 12px',
                  borderRadius: 6,
                  borderLeft: '3px solid #16a34a',
                  display: 'inline-block'
                }}>
                  ✅ You save ₹{((parseFloat(oldPrice) - unitPrice) * quantity).toFixed(2)} on {quantity} unit{quantity > 1 ? 's' : ''}
                </div>
              )}
            </div>

            {product.description && (
              <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '.75rem', marginBottom: '1rem', lineHeight: 1.6, color: '#555', border: '1px solid #e9ecef' }}>
                <h4 style={{ fontSize: '.9rem', fontWeight: 700, color: '#1f3a87', marginBottom: '.5rem', textTransform: 'uppercase', letterSpacing: '.5px' }}>About This Product</h4>
                <p style={{ margin: 0, fontSize: '.9rem' }}>{product.description}</p>
              </div>
            )}

            {product.variants && Object.keys(product.variants).length > 0 && (
              <div style={{ marginBottom: '1rem', padding: '1rem', background: '#f8f9fa', borderRadius: '.75rem', border: '1px solid #e9ecef' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1f3a87', marginBottom: '.75rem', textTransform: 'uppercase' }}>Choose Options</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  {Object.entries(product.variants).map(([type, vals]) => (
                    <div key={type}>
                      <label style={{ display: 'block', fontWeight: 700, marginBottom: '.3rem', color: '#1f3a87', fontSize: '.85rem', textTransform: 'uppercase' }}>{type}</label>
                      <select value={selectedVariants[type] || ''} onChange={e => handleVariantChange(type, e.target.value)}
                        style={{ width: '100%', padding: '.9rem 1rem', border: '2px solid #0ba0cd', borderRadius: '.5rem', fontSize: '.95rem', fontWeight: 500, color: '#1f3a87', background: '#fff', cursor: 'pointer' }}>
                        <option value="" disabled>Select {type}</option>
                        {Array.isArray(vals) && vals.map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {product.variations?.length > 0 && (() => {
              const variations = Array.isArray(product.variations) ? product.variations : (typeof product.variations === 'string' ? JSON.parse(product.variations) : []);
              if (!Array.isArray(variations) || variations.length === 0) return null;
              
              const variationItems = variations.map((v, i) => ({
                ...v,
                key: v.title || `${v.color || ''}-${v.size || ''}-${v.price || ''}-${i}`
              }));

              return (
                <div style={{ marginBottom: '1rem', padding: '1rem', background: '#fff7f0', borderRadius: '.75rem', border: '1px solid #ffe6cc' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#334155', marginBottom: 8 }}>
                    Selected: <strong style={{ color: '#0ba0cd' }}>{selectedVariation?.title || selectedVariants.color || 'Not selected'}</strong>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {variationItems.map((v, i) => {
                      const label = v.title || [v.color, v.size].filter(Boolean).join(' / ') || `Option ${i + 1}`;
                      const selected = selectedVariation && selectedVariation.title === v.title && selectedVariation.color === v.color && selectedVariation.size === v.size;
                      return (
                        <button key={v.key} onClick={() => selectVariation(v)}
                          style={{ padding: '8px 16px', borderRadius: 10, cursor: 'pointer', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10, transition: 'all .2s', border: selected ? '2px solid #0ba0cd' : '2px solid #e2e8f0', background: selected ? '#e0f2fe' : 'white', color: selected ? '#0369a1' : '#334155' }}>
                          {v.image && <img src={getImageUrl(v.image)} alt={label} style={{ width: 28, height: 28, borderRadius: 6, objectFit: 'cover' }} onError={e => e.target.style.display = 'none'} />}
                          <span>{label}</span>
                          {v.price && <span style={{ color: '#0ba0cd', fontWeight: 700 }}>₹{v.price}</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: '.4rem', color: '#1f3a87', fontSize: '.85rem', textTransform: 'uppercase', letterSpacing: '.5px' }}>Quantity</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <div className="pd-qty-wrap">
                  <button className="pd-qty-btn" onClick={() => changeQty(-1)}>−</button>
                  <input type="number" className="pd-qty-val" value={quantity} min="1" max={product.stock || 99}
                    onChange={e => setQuantity(Math.max(1, Math.min(product.stock || 99, parseInt(e.target.value) || 1)))} />
                  <button className="pd-qty-btn" onClick={() => changeQty(1)}>+</button>
                </div>
                {quantity > 1 && (
                  <div style={{ background: 'linear-gradient(135deg,#1f3a87,#0ba0cd)', color: '#fff', padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 700 }}>
                    {quantity} × ₹{unitPrice.toFixed(2)} = <span style={{ fontSize: 16 }}>₹{totalPrice}</span>
                  </div>
                )}
              </div>
              {product.stock > 0 && product.stock <= 20 && (
                <div style={{ marginTop: 6, color: '#d97706', fontSize: 13, fontWeight: 600 }}>⚠️ Only {product.stock} left in stock!</div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <button onClick={addToCart} disabled={product.stock <= 0}
                style={{ flex: 1, minWidth: 140, padding: '1.1rem 2rem', background: 'linear-gradient(135deg,#0ba0cd,#1f3a87)', color: '#fff', border: 'none', borderRadius: '.5rem', fontWeight: 700, fontSize: '1rem', cursor: product.stock <= 0 ? 'not-allowed' : 'pointer', opacity: product.stock <= 0 ? .5 : 1, transition: 'all .3s', textTransform: 'uppercase', boxShadow: '0 4px 15px rgba(31,58,135,.2)' }}
                onMouseEnter={e => { if (product.stock > 0) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(31,58,135,.35)'; } }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(31,58,135,.2)'; }}>
                🛒 Add to Cart
              </button>
              <button onClick={buyNow} disabled={product.stock <= 0}
                style={{ flex: 1, minWidth: 120, padding: '1.1rem 2rem', background: '#fff', color: '#1f3a87', border: '2.5px solid #1f3a87', borderRadius: '.5rem', fontWeight: 700, fontSize: '1rem', cursor: product.stock <= 0 ? 'not-allowed' : 'pointer', opacity: product.stock <= 0 ? .5 : 1, transition: 'all .3s', textTransform: 'uppercase' }}
                onMouseEnter={e => { if (product.stock > 0) { e.currentTarget.style.background = '#1f3a87'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateY(-2px)'; } }}
                onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#1f3a87'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                💳 Buy Now
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: '.6rem', padding: '1rem', background: '#f8f9fa', borderRadius: '.75rem' }}>
              {['✓ 7 Days Replacement', '✓ Cash on Delivery', '✓ Secure Payment', '✓ Free Delivery'].map(t => (
                <div key={t} style={{ fontSize: '.82rem', color: '#495057', fontWeight: 500 }}>{t}</div>
              ))}
            </div>

            <div style={{ marginTop: '1rem', padding: '1rem', background: '#f0f4f8', borderRadius: '.5rem', border: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '.9rem', color: '#666', marginRight: '.5rem' }}>📂 Category:</span>
              <span 
                onClick={() => navigate(`/categories/${categorySlug}`)} 
                style={{ 
                  color: '#0ba0cd', 
                  cursor: 'pointer', 
                  fontWeight: 600, 
                  textDecoration: 'underline',
                  fontSize: '.9rem'
                }}
              >
                {categoryLabel || 'Uncategorized'}
              </span>
            </div>
          </div>
        </div>

        {/* Specifications */}
        {specs.length > 0 && (
          <div style={{ background: '#fff', borderRadius: '.75rem', padding: 28, marginBottom: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,.06)', border: '1px solid #f1f5f9' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: 20 }}>📋 Technical Specifications</h2>
            <table className="pd-specs-tbl">
              <tbody>
                {specs.map((s, i) => (
                  <tr key={i}>
                    <td><span style={{ marginRight: 6 }}>{s.icon}</span>{s.label}</td>
                    <td>{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ── REVIEWS SECTION ── */}
        <div style={{ background: '#fff', borderRadius: '.75rem', padding: '2rem', marginBottom: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,.06)' }}>
          <ReviewsSection productId={id} />
        </div>

        {/* ── RELATED PRODUCTS ── */}
        {relatedProducts.length > 0 && (
          <div style={{ background: '#fff', borderRadius: '.75rem', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,.06)' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, textAlign: 'center', marginBottom: '.5rem', color: '#1f3a87', textTransform: 'uppercase' }}>
              ✨ You Might Also Like
            </h2>
            <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: 14, marginBottom: 0 }}>{relatedProducts.length} related products</p>

            <div className="pd-related-grid">
              {relatedProducts.map(item => {
                const itemDiscount = item.old_price && item.price ? Math.round((1 - item.price / item.old_price) * 100) : 0;
                const itemRating   = parseFloat(item.rating) || 0;
                const itemLink = item.seo_url || item.slug || item.id;
                return (
                  <div key={item.id} className="pd-rel-card" onClick={() => { navigate(`/product/${itemLink}`); window.scrollTo(0, 0); }}>
                    <div style={{ position: 'relative' }}>
                      {itemDiscount > 0 && (
                        <div style={{ 
                          position: 'absolute', 
                          top: 8, 
                          left: 8, 
                          background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
                          color: '#fff', 
                          fontSize: 11, 
                          fontWeight: 900, 
                          width: 48,
                          height: 48,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          zIndex: 2,
                          boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)',
                          flexDirection: 'column'
                        }}>
                          <span style={{fontSize: 16, fontWeight: 900, lineHeight: 1}}>{itemDiscount}%</span>
                          <span style={{fontSize: 9, fontWeight: 700, letterSpacing: 0.5}}>OFF</span>
                        </div>
                      )}
                      <div style={{ aspectRatio: '1', background: '#f8f9fa', borderRadius: '.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '.75rem', overflow: 'hidden', padding: '1rem' }}>
                        <img src={getImageUrl(item.image) || 'https://via.placeholder.com/200?text=Product'} alt={item.name}
                          style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                          onError={e => e.target.src = 'https://via.placeholder.com/200?text=Product'} />
                      </div>
                    </div>

                    {item.category_name && (
                      <span style={{ fontSize: 11, color: '#0ba0cd', fontWeight: 700, textTransform: 'uppercase', letterSpacing: .5 }}>{item.category_name}</span>
                    )}

                    <h5 style={{ fontWeight: 600, color: '#1f3a87', margin: '.4rem 0 .5rem', fontSize: '.9rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.4, flex: 1 }}>
                      {item.name}
                    </h5>

                    {/* ✅ Star rating on related product card */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                      <div style={{ display: 'flex', gap: 1 }}>
                        {[1,2,3,4,5].map(s => (
                          <span key={s} style={{ fontSize: 15, color: s <= Math.round(itemRating) ? '#f59e0b' : '#d1d5db', lineHeight: 1 }}>★</span>
                        ))}
                      </div>
                      {itemRating > 0
                        ? <span style={{ fontSize: 12, color: '#64748b', fontWeight: 600 }}>{itemRating.toFixed(1)}</span>
                        : <span style={{ fontSize: 12, color: '#94a3b8' }}>No reviews</span>
                      }
                      {item.review_count > 0 && <span style={{ fontSize: 11, color: '#94a3b8' }}>({item.review_count})</span>}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4, marginBottom: '.5rem' }}>
                      <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0ba0cd' }}>₹{item.price}</span>
                      {item.old_price && <span style={{ fontSize: 12, textDecoration: 'line-through', color: '#aaa' }}>₹{item.old_price}</span>}
                    </div>

                    <span style={{ fontSize: 11, fontWeight: 600, color: item.stock > 0 ? '#16a34a' : '#dc2626', marginBottom: '.6rem', display: 'block' }}>
                      {item.stock > 0 ? '✓ In Stock' : '✕ Out of Stock'}
                    </span>

                    <button style={{ width: '100%', padding: '.7rem', background: 'linear-gradient(135deg,#0ba0cd,#1f3a87)', color: '#fff', border: 'none', borderRadius: '.5rem', fontWeight: 700, cursor: 'pointer', fontSize: '.82rem', textTransform: 'uppercase', letterSpacing: .5, marginTop: 'auto' }}>
                      View Details →
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}