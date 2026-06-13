import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL, API_FALLBACK_URL, BACKEND_URL } from '../../config/api';
import { exportToCSV } from '../../utils/exportToCSV';
import { getImageUrl } from '../../utils/imageHelper';

export default function ProductManagement() {
  const [activeView, setActiveView] = useState('list');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const isLoadingProduct = useRef(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showCategoryModal, setShowCategoryModal] = useState(false);

  // ── NEW: lightbox + related search ──
  const [lightboxImg, setLightboxImg] = useState(null);
  const [relatedSearch, setRelatedSearch] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category_id: '',
    subcategory_id: '',
    brand_id: '',
    price: '',
    old_price: '',
    stock: '',
    description: '',
    seo_url: '',
    meta_title: '',
    meta_description: '',
    meta_keywords: '',
    discount_percentage: 0,
    image: '',
    images: [],
    variants: {},
    variantCombinations: {},
    home_sections: [],
    variations: [],
    related_products: [],     // ← NEW
    // ── NEW: spec fields ──
    operation_mode: '',
    current_rating: '',
    operating_voltage: '',
    connector_type: '',
    power: '',
    material: '',
    weight: '',
    dimensions: '',
    brand_logo: '',
    rating: '',
  });

  const [brands, setBrands] = useState([]);

  const [categoryFormData, setCategoryFormData] = useState({
    name: '', slug: '', description: '', parent_id: null, image: '', color: ''
  });

  const [imageURLs, setImageURLs] = useState([]);
  const [newImageURL, setNewImageURL] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    const loadBrands = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/brands.php`);
        const json = await res.json();
        if (json.success) setBrands(json.data || []);
        else setBrands([]);
      } catch (err) {
        try {
          const saved = JSON.parse(localStorage.getItem('brands') || '[]');
          if (Array.isArray(saved)) setBrands(saved);
          else setBrands([]);
        } catch (e) { setBrands([]); }
      }
    };
    loadBrands();
  }, []);

  // Fetch subcategories when category changes
  useEffect(() => {
    if (formData.category_id) {
      fetchSubcategories(formData.category_id, isLoadingProduct.current ? isLoadingProduct.subcatId : null);
      // Reset subcategory_id when category changes (but not when loading a product for editing)
      if (!isLoadingProduct.current) {
        setFormData(prev => ({ ...prev, subcategory_id: '' }));
      }
    } else {
      setSubcategories([]);
    }
  }, [formData.category_id]);

  const fetchCategories = async () => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
      
      const response = await fetch(`${API_BASE_URL}/categories.php`, { 
        signal: controller.signal 
      });
      clearTimeout(timeoutId);
      
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      
      const data = await response.json();
      if (data.success) setCategories(data.data || []);
    } catch (err) { 
      console.error('Error fetching categories:', err);
      // Silently fail for categories as it's not critical
    }
  };

  const fetchSubcategories = async (categoryId, preselectId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/subcategories.php?category_id=${categoryId}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      
      const data = await response.json();
      if (data.success) {
        setSubcategories(data.data || []);
        if (preselectId) setFormData(prev => ({ ...prev, subcategory_id: String(preselectId) }));
      } else setSubcategories([]);
    } catch (err) {
      console.error('Error fetching subcategories:', err);
      setSubcategories([]);
    }
  };

  const fetchProducts = async () => {
    setLoading(true); 
    setError(null);
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout
      
      const response = await fetch(`${API_BASE_URL}/products.php`, { 
        signal: controller.signal 
      });
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      if (data.success) {
        setProducts(data.data);
      } else {
        setError(data.message || 'Failed to load products');
      }
    } catch (err) {
      console.error('Fetch products error:', err);
      const errorMsg = err.name === 'AbortError' 
        ? 'Request timeout - backend may not be running' 
        : err.message;
      setError('Failed to fetch products: ' + errorMsg);
    } finally { 
      setLoading(false);
    }
  };

  const createCategory = async () => {
    if (!categoryFormData.name || !categoryFormData.slug) { alert('Category name and slug are required'); return; }
    try {
      const response = await fetch(`${API_BASE_URL}/categories.php`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(categoryFormData)
      });
      const result = await response.json();
      if (result.success) {
        alert('Category created successfully!'); fetchCategories(); setShowCategoryModal(false);
        setCategoryFormData({ name: '', slug: '', description: '', parent_id: null, image: '', color: '' });
      } else alert('Error: ' + result.message);
    } catch (err) { alert('Failed to create category: ' + err.message); }
  };

  const createProductWithImages = async (data) => {
    // More detailed validation
    const errors = [];
    if (!data.name || data.name.trim() === '') errors.push('Product name is required');
    if (!data.sku || data.sku.trim() === '') errors.push('SKU is required');
    if (!data.category_id) errors.push('Category is required');
    if (data.price === '' || data.price === null || data.price === undefined) errors.push('Price is required');
    if (data.stock === '' || data.stock === null || data.stock === undefined) errors.push('Stock is required');
    
    if (errors.length > 0) {
      alert('❌ Please fill in all required fields:\n\n' + errors.join('\n'));
      return;
    }
    
    console.log('🔍 CREATING PRODUCT - DATA BEING SENT:', data);
    console.log('  - Category ID:', data.category_id, 'Type:', typeof data.category_id);
    console.log('  - Stock:', data.stock, 'Type:', typeof data.stock);
    console.log('  - Brand ID:', data.brand_id, 'Type:', typeof data.brand_id);
    console.log('  - Related Products:', data.related_products, 'Type:', typeof data.related_products, 'Count:', data.related_products?.length);
    console.log('  - Images count:', data.images ? data.images.length : 0);
    console.log('  - Variations count:', data.variations ? data.variations.length : 0);
    console.log('📋 FULL JSON TO SEND:', JSON.stringify(data, null, 2));
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/products.php`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
      });
      const result = await response.json();
      console.log('📋 API RESPONSE:', result);
      if (result.success) { alert('✅ Product created successfully!'); fetchProducts(); setActiveView('list'); resetForm(); }
      else alert('❌ Error: ' + result.message);
    } catch (err) { alert('❌ Failed to create product: ' + err.message); }
    finally { setLoading(false); }
  };

  const updateProductWithImages = async (data) => {
    if (!data.id) return;
    if (!data.category_id) {
      alert('❌ Category is required'); return;
    }
    console.log('🔄 UPDATING PRODUCT - DATA BEING SENT:', data);
    console.log('  - Product ID:', data.id);
    console.log('  - Related Products:', data.related_products, 'Type:', typeof data.related_products, 'Count:', data.related_products?.length);
    console.log('📋 FULL JSON TO SEND:', JSON.stringify(data, null, 2));
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/products.php`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
      });
      const result = await response.json();
      console.log('📋 API UPDATE RESPONSE:', result);
      if (result.success) { alert('✅ Product updated successfully!'); fetchProducts(); setActiveView('list'); resetForm(); }
      else alert('❌ Error: ' + result.message);
    } catch (err) { alert('❌ Failed to update product: ' + err.message); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/products.php?id=${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (data.success) { alert('Product deleted successfully!'); fetchProducts(); }
      else alert('Error: ' + data.message);
    } catch (err) { alert('Failed to delete product: ' + err.message); }
    finally { setLoading(false); }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || filterCategory === 'All' || product.category_name === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Extract relative paths from image URLs (for display purposes)
  const normalizeImageURLs = (urls) => (Array.isArray(urls) ? urls : [])
    .map(img => img && img.trim())
    .filter(Boolean)
    .map(img => getImageUrl(img));

  // Extract just the relative path (for saving to database)
  // This strips the domain part and keeps only /uploads/... or /backend/uploads/... etc.
  const extractRelativePath = (fullUrl) => {
    if (!fullUrl) return '';
    const trimmed = fullUrl.trim();
    
    // If already a relative path, return as-is
    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
      return trimmed;
    }
    
    // Parse full URL and extract pathname
    try {
      const url = new URL(trimmed);
      let pathname = url.pathname;
      
      // Remove app base path if present (e.g., /electrifit)
      if (false) {
        pathname = pathname;
      }
      
      return pathname;
    } catch (e) {
      return trimmed;
    }
  };

  const uploadImageWithFallback = async (formData) => {
    // Prefer production/back-end endpoints first. Only try localhost dev server when running locally.
    const origin = window.location.origin;
    const hostname = window.location.hostname;
    const isLocal = hostname === 'localhost' || hostname === '127.0.0.1';

    const preferred = [
      `${BACKEND_URL}/backend/api/upload-image.php`,
      `${BACKEND_URL}/api/upload-image.php`,
      `${origin}/backend/api/upload-image.php`,
      `${origin}/api/upload-image.php`,
      `${API_BASE_URL}/upload-image.php`,
      `${API_FALLBACK_URL}/upload-image.php`,
    ].filter(Boolean);

    const localCandidates = [
      'http://localhost:8000/api/upload-image.php',
      'http://127.0.0.1:8000/api/upload-image.php'
    ];

    const uploadUrls = isLocal ? [...localCandidates, ...preferred] : [...preferred, ...localCandidates];
    
    let lastError;
    
    for (const uploadUrl of uploadUrls) {
      try {
        console.log(`📤 Uploading image to: ${uploadUrl}`);
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);
        
        const response = await fetch(uploadUrl, { 
          method: 'POST', 
          body: formData,
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          lastError = `HTTP ${response.status}: ${response.statusText}`;
          console.warn(`⚠️  Upload failed at ${uploadUrl}:`, lastError);
          continue;
        }
        
        const result = await response.json();
        console.log('📋 Server response:', result);
        
        if (result.success) {
          let imageUrl = result.url || result.data?.image_url || result.image_url;
          if (imageUrl) {
            // Validate that the returned URL is accessible. If not, try sensible fallbacks:
            // 1) If URL points to localhost but the app is running on a different host, try replacing host with current origin
            // 2) Try `BACKEND_URL` + pathname
            // 3) If none work, fall back to the original returned URL
            // Use an image load test (Image object) to avoid CORS/HEAD issues when validating availability.
            const loadTest = (url) => new Promise((resolve) => {
              try {
                const img = new Image();
                img.onload = () => resolve(true);
                img.onerror = () => resolve(false);
                // Add a cache-busting query to avoid stale 304 responses during rapid dev cycles
                img.src = url + (url.includes('?') ? '&' : '?') + 'v=' + Date.now();
                // Timeout fallback
                setTimeout(() => resolve(false), 5000);
              } catch (e) { resolve(false); }
            });

            const resolved = await (async () => {
              const ok = await loadTest(imageUrl);
              if (ok) return imageUrl;

              try {
                const parsed = new URL(imageUrl, window.location.origin);
                if ((parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
                  const alt = window.location.origin + parsed.pathname;
                  if (await loadTest(alt)) return alt;
                }

                const backendRoot = BACKEND_URL.replace(/\/$/, '');
                const alt2 = backendRoot + parsed.pathname;
                if (await loadTest(alt2)) return alt2;
              } catch (e) {
                // ignore URL parsing errors
              }

              return imageUrl;
            })();

            console.log('✅ Upload successful:', resolved);
            return { ...result, url: resolved };
          }
        }
        
        lastError = result.message || 'Server returned no image URL';
        console.warn(`⚠️  Upload rejected at ${uploadUrl}:`, lastError);
        continue;
        
      } catch (err) {
        lastError = err.message || 'Network error';
        console.warn(`⚠️  Request failed at ${uploadUrl}:`, lastError);
        continue;
      }
    }
    
    throw new Error(`Upload failed. Last error: ${lastError}`);
  };

  const handleEdit = async (product) => {
    setSelectedProduct(product);
    
    // CRITICAL FIX: Fetch full product data from GET single endpoint
    // The GET multiple endpoint doesn't include gallery images, only featured image
    // So we need to fetch the product by ID to get ALL images including gallery images
    let fullProductData = product;
    try {
      const response = await fetch(`${API_BASE_URL}/products.php?id=${product.id}`);
      const result = await response.json();
      if (result.success && result.data) {
        fullProductData = result.data;
        console.log('✅ Fetched full product data with images:', fullProductData.images?.length || 0, 'images');
      }
    } catch (err) {
      console.warn('⚠️ Failed to fetch full product data, using list data:', err);
      // Fall through to using the product from list
    }
    
    const sourceImages = Array.isArray(fullProductData.images) && fullProductData.images.length > 0
      ? fullProductData.images
      : (fullProductData.image ? [fullProductData.image] : []);
    const productImages = normalizeImageURLs(sourceImages);
    // IMPORTANT: Store relative paths (database format) for formData.images
    const relativeImagePaths = sourceImages.map(img => extractRelativePath(img)).filter(Boolean);

    let parsedHomeSections = [];
    try {
      if (fullProductData.home_sections) {
        let parsed = typeof fullProductData.home_sections === 'string' ? JSON.parse(fullProductData.home_sections) : fullProductData.home_sections;
        // Handle double-encoded strings
        if (typeof parsed === 'string') parsed = JSON.parse(parsed);
        parsedHomeSections = Array.isArray(parsed) ? parsed : [];
      }
    } catch (e) { parsedHomeSections = []; }

    // ── NEW: parse related_products ──
    let parsedRelated = [];
    try {
      if (fullProductData.related_products) {
        const raw = typeof fullProductData.related_products === 'string' ? JSON.parse(fullProductData.related_products) : fullProductData.related_products;
        parsedRelated = raw.map(x => typeof x === 'object' ? x.id : parseInt(x)).filter(Boolean);
      }
    } catch (e) { parsedRelated = []; }

    // ── Parse variations (handle double-encoded) ──
    let parsedVariations = [];
    try {
      if (fullProductData.variations) {
        let parsed = typeof fullProductData.variations === 'string' ? JSON.parse(fullProductData.variations) : fullProductData.variations;
        if (typeof parsed === 'string') parsed = JSON.parse(parsed);
        parsedVariations = Array.isArray(parsed) ? parsed : [];
      }
    } catch (e) { parsedVariations = []; }

    isLoadingProduct.current = true;
    isLoadingProduct.subcatId = String(fullProductData.subcategory_id || '');
    setFormData({
      id: fullProductData.id,
      name: fullProductData.name,
      sku: fullProductData.sku,
      category_id: String(fullProductData.category_id || ''),
      subcategory_id: '',
      brand_id: fullProductData.brand_id || fullProductData.brand || '',
      price: fullProductData.price,
      old_price: fullProductData.old_price || fullProductData.compare_price || '',
      stock: fullProductData.stock,
      description: fullProductData.description || '',
      seo_url: fullProductData.slug || fullProductData.seo_url || '',
      meta_title: fullProductData.meta_title || '',
      meta_description: fullProductData.meta_description || '',
      meta_keywords: fullProductData.meta_keywords || '',
      discount_percentage: fullProductData.discount_percentage || 0,
      image: relativeImagePaths[0] || extractRelativePath(fullProductData.image || ''),
      images: relativeImagePaths,
      variants: fullProductData.variants || {},
      variantCombinations: {},
      variations: parsedVariations,
      home_sections: parsedHomeSections || [],
      related_products: parsedRelated,
      // spec fields
      operation_mode: fullProductData.operation_mode || '',
      current_rating: fullProductData.current_rating || '',
      operating_voltage: fullProductData.operating_voltage || '',
      connector_type: fullProductData.connector_type || '',
      power: fullProductData.power || '',
      material: fullProductData.material || '',
      weight: fullProductData.weight || '',
      dimensions: fullProductData.dimensions || '',
      brand_logo: fullProductData.brand_logo || '',
      rating: fullProductData.rating || '',
    });
    setTimeout(() => { isLoadingProduct.current = false; }, 100);
    setImageURLs(productImages);
    setActiveView('edit');
  };

  const resetForm = () => {
    setFormData({
      name: '', sku: '', category_id: categories.length > 0 ? String(categories[0].id) : '', subcategory_id: '', brand_id: '', price: '', old_price: '',
      stock: '', description: '', seo_url: '', meta_title: '', meta_description: '',
      meta_keywords: '', discount_percentage: 0, image: '', images: [], variants: {},
      variantCombinations: {}, variations: [], home_sections: [], related_products: [],
      operation_mode: '', current_rating: '', operating_voltage: '', connector_type: '',
      power: '', material: '', weight: '', dimensions: '', brand_logo: '', rating: '',
    });
    setSelectedProduct(null); setImageURLs([]); setNewImageURL('');
  };

  const getStatusFromStock = (stock) => {
    const stockNum = parseInt(stock) || 0;
    if (stockNum > 20) return 'In Stock';
    if (stockNum > 0) return 'Low Stock';
    return 'Out of Stock';
  };

  const getStatusBadge = (status) => {
    if (status === 'In Stock') return 'success';
    if (status === 'Low Stock') return 'warning';
    return 'danger';
  };

  const handleSubmit = () => {
    const brandObj = brands.find(b => b.id && b.id.toString() === (formData.brand_id || '').toString());
    
    // Use formData.images which now contains database-ready relative paths
    // Ensure it's an array and filter out empty values
    const imagePathsForDB = (formData.images || [])
      .filter(Boolean)
      .map(img => {
        const extracted = extractRelativePath(img);
        return extracted;
      })
      .filter(Boolean);
    
    console.log('📸 Images for database:', imagePathsForDB);
    
    // Convert numeric fields to proper types
    const updatedFormData = {
      ...formData,
      category_id: parseInt(formData.category_id) || null,
      subcategory_id: formData.subcategory_id ? parseInt(formData.subcategory_id) : null,
      brand_id: formData.brand_id ? parseInt(formData.brand_id) : null,
      price: parseFloat(formData.price) || 0,
      old_price: parseFloat(formData.old_price) || 0,
      stock: parseInt(formData.stock) || 0,
      discount_percentage: parseInt(formData.discount_percentage) || 0,
      rating: parseFloat(formData.rating) || 0,
      image: imagePathsForDB[0] || '',
      images: imagePathsForDB,
      brand_name: brandObj ? brandObj.name : (formData.brand || formData.brand_name || ''),
      brand_logo: formData.brand_logo || '',
      variations: (formData.variations || []).map(v => ({
        ...v,
        price: parseFloat(v.price) || 0,
      })),
      home_sections: formData.home_sections || [],
      related_products: (formData.related_products || []).map(id => parseInt(id)),
    };
    
    if (activeView === 'edit') updateProductWithImages(updatedFormData);
    else createProductWithImages(updatedFormData);
  };

  const addImageURL = () => {
    const url = newImageURL.trim();
    if (!url) return;
    const normalized = getImageUrl(url); // For display
    const relativePath = extractRelativePath(url); // For storage
    
    if (!relativePath) {
      alert('❌ Invalid image URL');
      return;
    }
    
    const updated = [normalized, ...imageURLs];
    setImageURLs(updated);
    
    // Update formData with relative paths
    const updatedPaths = updated.map(u => extractRelativePath(u)).filter(Boolean);
    setFormData(prev => ({ 
      ...prev, 
      image: updatedPaths[0] || '', 
      images: updatedPaths 
    }));
    
    setNewImageURL('');
  };

  const handleImageUpload = async (e, setAsFeatured = false) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    
    for (const file of files) {
      // Validation
      if (!file.type.startsWith('image/')) {
        alert(`❌ File "${file.name}" is not an image`);
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert(`❌ File "${file.name}" is too large (max 5MB)`);
        continue;
      }
      
      console.log(`📸 Starting upload: ${file.name} (${(file.size / 1024).toFixed(2)}KB)`);
      const previewUrl = URL.createObjectURL(file);
      
      setUploadingImage(true);
      // Add preview to UI immediately
      if (setAsFeatured) {
        setImageURLs(prev => [previewUrl, ...prev]);
      } else {
        setImageURLs(prev => [...prev, previewUrl]);
      }
      
      try {
        const uploadFormData = new FormData();
        uploadFormData.append('image', file, file.name);
        
        console.log(`📤 Uploading to backend...`);
        const result = await uploadImageWithFallback(uploadFormData);
        
        if (result.success && result.url) {
          const normalized = getImageUrl(result.url);
          const relativePath = extractRelativePath(result.url);
          console.log(`✅ Upload successful: ${normalized}`);
          
          // Update imageURLs - replace preview with actual URL (for display)
          setImageURLs(prev => prev.map(url => url === previewUrl ? normalized : url));
          
          // Update formData with correct images array (store relative paths in DB)
          setFormData(prev => {
            let newImages;
            if (setAsFeatured) {
              // Replace first image or prepend if empty
              newImages = prev.images && prev.images.length > 0
                ? [relativePath, ...prev.images.slice(1)]
                : [relativePath];
            } else {
              // Append to existing images or create new array
              newImages = prev.images && prev.images.length > 0
                ? [...prev.images, relativePath]
                : [relativePath];
            }
            
            return {
              ...prev,
              image: newImages[0] || relativePath,
              images: newImages
            };
          });
          
          console.log(`✅ ${file.name} uploaded successfully!`);
        } else {
          throw new Error(result.message || 'Upload returned failure');
        }
      } catch (err) {
        console.error('❌ Upload error:', err);
        // Remove preview on error
        setImageURLs(prev => prev.filter(url => url !== previewUrl));
        alert(`❌ Upload Failed:\n\n${err.message}`);
      } finally {
        setUploadingImage(false);
      }
    }
    
    e.target.value = '';
  };

  const handleVariationImageUpload = async (e, idx) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Validation
    if (!file.type.startsWith('image/')) {
      alert(`❌ File "${file.name}" is not an image`);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert(`❌ File "${file.name}" is too large (max 5MB)`);
      return;
    }
    
    console.log(`📸 Starting variation image upload: ${file.name} (Variation #${idx + 1})`);
    setUploadingImage(true);
    
    try {
      const uploadFormData = new FormData();
      uploadFormData.append('image', file, file.name);
      
      console.log(`📤 Uploading variation image to backend...`);
      const result = await uploadImageWithFallback(uploadFormData);
      
      if (result.success && result.url) {
        const normalized = getImageUrl(result.url);
        const relativePath = extractRelativePath(result.url);
        console.log(`✅ Variation image uploaded: ${normalized}`);
        
        // Update only the specific variation's image, not all images
        setFormData(prevForm => {
          const copy = { ...prevForm };
          copy.variations = [...(copy.variations || [])];
          if (!copy.variations[idx]) {
            copy.variations[idx] = {};
          }
          copy.variations[idx] = {
            ...(copy.variations[idx] || {}),
            image: relativePath
          };
          return copy;
        });
        
        // Update imageURLs only for preview purposes (if needed for lightbox)
        // Note: Keep it separate from product images
        setImageURLs(prev => {
          const updated = [...prev];
          // Only add to preview if not already there
          if (!updated.find(url => url === normalized)) {
            updated.push(normalized);
          }
          return updated;
        });
        
        alert(`✅ Variation image uploaded successfully!`);
      } else {
        throw new Error(result.message || 'Server returned failure');
      }
    } catch (err) {
      console.error('❌ Variation image upload error:', err);
      alert(`❌ Upload Failed:\n\n${err.message}`);
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const removeImage = (index) => {
    const updated = imageURLs.filter((_, i) => i !== index);
    setImageURLs(updated);
    
    // Also update formData.images to keep it in sync
    // Extract the relative paths from the updated imageURLs
    const updatedPaths = updated.map(url => extractRelativePath(url)).filter(Boolean);
    
    setFormData(prev => ({
      ...prev,
      image: updatedPaths[0] || '',
      images: updatedPaths
    }));
    console.log('🗑️  Image removed at index ' + index + ', remaining images:', updated.length);
  };
  const moveImageUp = (index) => {
    if (index === 0) return;
    const n = [...imageURLs];
    [n[index - 1], n[index]] = [n[index], n[index - 1]];
    setImageURLs(n);
    
    // Update formData with correct relative paths
    const updatedPaths = n.map(url => extractRelativePath(url)).filter(Boolean);
    setFormData(prev => ({ ...prev, image: updatedPaths[0] || '', images: updatedPaths }));
  };
  const moveImageDown = (index) => {
    if (index === imageURLs.length - 1) return;
    const n = [...imageURLs];
    [n[index], n[index + 1]] = [n[index + 1], n[index]];
    setImageURLs(n);
    
    // Update formData with correct relative paths
    const updatedPaths = n.map(url => extractRelativePath(url)).filter(Boolean);
    setFormData(prev => ({ ...prev, image: updatedPaths[0] || '', images: updatedPaths }));
  };

  const generateSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  // ── NEW: toggle related product ──
  const toggleRelated = (pid) => {
    const pidStr = String(pid);
    const cur = (formData.related_products || []).map(id => String(id));
    const newList = cur.includes(pidStr) ? cur.filter(x => x !== pidStr) : [...cur, pidStr];
    const intList = newList.map(id => parseInt(id));
    setFormData({ ...formData, related_products: intList });
    console.log('🔗 Related products toggled:', { before: cur, after: intList, pid });
  };

  const relatedCandidates = products.filter(p =>
    p.id !== formData.id &&
    (relatedSearch === '' ||
      p.name.toLowerCase().includes(relatedSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(relatedSearch.toLowerCase()))
  ).sort((a, b) => {
    const selectedIds = (formData.related_products || []).map(id => String(id));
    const aSelected = selectedIds.includes(String(a.id)) ? 0 : 1;
    const bSelected = selectedIds.includes(String(b.id)) ? 0 : 1;
    return aSelected - bSelected; // Selected items (0) come first
  });

  return (
    <>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      <style>{`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --electric-purple: #a855f7;
          --electric-pink: #ec4899;
          --dark-bg: #0f172a;
          --dark-card: #1e293b;
          --border-glow: rgba(6, 182, 212, 0.2);
        }
        body { background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%); min-height: 100vh; color: #fff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        .product-container { padding: 2rem; max-width: 100%; width: 100%; margin: 0; box-sizing: border-box; }
        .header-card { background: rgba(30, 41, 59, 0.5); backdrop-filter: blur(20px); border: 1px solid var(--border-glow); border-radius: 1rem; padding: 2rem; margin-bottom: 2rem; }
        .page-title { background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; font-weight: bold; font-size: 2rem; margin-bottom: 0.5rem; }
        .stats-row { display: flex; gap: 1rem; margin-top: 1.5rem; flex-wrap: wrap; }
        .stat-box { flex: 1; min-width: 150px; background: rgba(15, 23, 42, 0.5); border: 1px solid var(--border-glow); border-radius: 0.75rem; padding: 1rem; text-align: center; }
        .stat-value { font-size: 1.8rem; font-weight: bold; background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .stat-label { color: #94a3b8; font-size: 0.9rem; margin-top: 0.25rem; }
        .controls-card { background: rgba(30, 41, 59, 0.5); backdrop-filter: blur(20px); border: 1px solid var(--border-glow); border-radius: 1rem; padding: 1.5rem; margin-bottom: 2rem; }
        .search-input, .form-control, .form-select { background: rgba(15, 23, 42, 0.5); border: 1px solid var(--border-glow); color: #fff; border-radius: 0.5rem; padding: 0.75rem 1rem; }
        .search-input:focus, .form-control:focus, .form-select:focus { background: rgba(15, 23, 42, 0.7); border-color: var(--electric-cyan); box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.2); color: #fff; outline: none; }
        .form-select option { background: #1e293b; color: #fff; }
        .search-input::placeholder, .form-control::placeholder { color: #94a3b8; }
        textarea.form-control { color: #fff !important; }
        .form-control::-webkit-autofill { -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.7) inset !important; -webkit-text-fill-color: #fff !important; }
        .form-control::-webkit-autofill:focus { -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.7) inset !important; -webkit-text-fill-color: #fff !important; }
        .form-control::-webkit-autofill::first-line { color: #fff; }
        input[type="text"], input[type="email"], input[type="password"], input[type="number"], input[type="tel"], input[type="url"], textarea { color: #fff !important; }
        input[type="text"]::placeholder, input[type="email"]::placeholder, input[type="password"]::placeholder, input[type="number"]::placeholder, input[type="tel"]::placeholder, input[type="url"]::placeholder, textarea::placeholder { color: #94a3b8 !important; }
        .btn-primary-custom { background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue)); border: none; color: white; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; transition: all 0.3s; cursor: pointer; }
        .btn-primary-custom:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(6, 182, 212, 0.3); }
        .btn-primary-custom:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .btn-outline-custom { background: transparent; border: 1px solid var(--electric-cyan); color: var(--electric-cyan); padding: 0.5rem 1rem; border-radius: 0.5rem; transition: all 0.3s; cursor: pointer; }
        .btn-outline-custom:hover { background: rgba(6, 182, 212, 0.1); color: var(--electric-cyan); }
        .btn-success-custom { background: linear-gradient(135deg, #10b981, #059669); border: none; color: white; padding: 0.5rem 1rem; border-radius: 0.5rem; font-weight: 600; transition: all 0.3s; cursor: pointer; }
        .btn-success-custom:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3); }
        .products-table-card { background: rgba(15, 23, 42, 0.8); backdrop-filter: blur(20px); border: 1px solid var(--border-glow); border-radius: 1rem; padding: 1.5rem; overflow-x: auto; }
        .table { color: #fff; margin-bottom: 0; background: transparent !important; }
        .table thead th { background: rgba(30, 41, 59, 0.95) !important; border-bottom: 2px solid rgba(6, 182, 212, 0.3) !important; color: #06b6d4 !important; font-weight: 700 !important; border-top: none !important; padding: 1rem !important; white-space: nowrap; text-transform: uppercase; }
        .table tbody tr { border-bottom: 1px solid rgba(6, 182, 212, 0.15) !important; transition: all 0.3s; background: rgba(20, 30, 48, 0.8) !important; }
        .table tbody tr:hover { background: rgba(30, 41, 59, 0.95) !important; box-shadow: inset 0 0 15px rgba(6, 182, 212, 0.2); }
        .table tbody td { border: none !important; padding: 1rem !important; vertical-align: middle; color: #e2e8f0 !important; background: transparent !important; }
        .table tbody tr:nth-child(even) { background: rgba(15, 23, 42, 0.6) !important; }
        .table tbody tr:nth-child(even):hover { background: rgba(30, 41, 59, 0.95) !important; }
        .table-striped > tbody > tr:nth-of-type(odd) { background: rgba(20, 30, 48, 0.8) !important; }
        .table-striped > tbody > tr:nth-of-type(even) { background: rgba(15, 23, 42, 0.6) !important; }
        .table-striped > tbody > tr:nth-of-type(odd) > *, .table-striped > tbody > tr:nth-of-type(even) > * { background: transparent !important; }
        .product-name { font-weight: 600; color: #e2e8f0 !important; }
        .product-sku { color: var(--electric-cyan); font-family: 'Courier New', monospace; font-size: 0.85rem; }
        .action-btn { background: transparent; border: none; color: #94a3b8; padding: 0.5rem; cursor: pointer; transition: all 0.3s; font-size: 1.1rem; }
        .action-btn:hover { color: var(--electric-cyan); transform: scale(1.1); }
        .action-btn.delete:hover { color: #ef4444; }
        .form-card { background: rgba(30, 41, 59, 0.5); backdrop-filter: blur(20px); border: 1px solid var(--border-glow); border-radius: 1rem; padding: 2rem; }
        .form-section { margin-bottom: 2rem; }
        .form-section-title { color: var(--electric-cyan); font-weight: 600; font-size: 1.2rem; margin-bottom: 1rem; }
        .form-label { color: #94a3b8; font-weight: 500; margin-bottom: 0.5rem; }
        .tab-buttons { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
        .tab-btn { padding: 0.75rem 1.5rem; background: transparent; border: 1px solid var(--border-glow); color: #94a3b8; border-radius: 0.5rem; cursor: pointer; transition: all 0.3s; font-weight: 500; }
        .tab-btn.active { background: linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(59, 130, 246, 0.2)); color: var(--electric-cyan); border-color: var(--electric-cyan); }
        .stock-indicator { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 0.5rem; }
        .stock-high { background: #10b981; } .stock-medium { background: #f59e0b; } .stock-low { background: #ef4444; }
        .error-message { background: rgba(239, 68, 68, 0.1); border: 1px solid #ef4444; color: #ef4444; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; }
        .loading-spinner { text-align: center; padding: 3rem; color: var(--electric-cyan); font-size: 1.2rem; }
        .image-preview-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 0.75rem; margin-top: 0.75rem; }
        .image-preview-card { position: relative; background: rgba(15, 23, 42, 0.5); border: 1px solid var(--border-glow); border-radius: 0.5rem; overflow: hidden; aspect-ratio: 1; cursor: pointer; }
        .image-preview-card img { width: 100%; height: 100%; object-fit: cover; }
        .image-preview-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.7); display: flex; align-items: center; justify-content: center; gap: 0.4rem; opacity: 0; transition: opacity 0.3s; flex-wrap: wrap; }
        .image-preview-card:hover .image-preview-overlay { opacity: 1; }
        .image-control-btn { background: rgba(6, 182, 212, 0.2); border: 1px solid var(--electric-cyan); color: var(--electric-cyan); width: 30px; height: 30px; border-radius: 4px; cursor: pointer; transition: all 0.3s; display: flex; align-items: center; justify-content: center; font-size: 13px; }
        .image-control-btn:hover { background: rgba(6, 182, 212, 0.4); transform: scale(1.1); }
        .image-control-btn.delete:hover { background: rgba(239, 68, 68, 0.4); border-color: #ef4444; color: #ef4444; }
        .primary-badge { position: absolute; top: 0.4rem; left: 0.4rem; background: var(--electric-cyan); color: #0f172a; padding: 2px 6px; border-radius: 0.25rem; font-size: 0.65rem; font-weight: bold; z-index: 2; }
        .add-image-section { background: rgba(15, 23, 42, 0.3); border: 2px dashed var(--border-glow); border-radius: 0.5rem; padding: 1.5rem; margin-bottom: 1rem; }
        .image-input-group { display: flex; gap: 0.5rem; }
        .image-input-group input { flex: 1; }
        .add-image-btn { background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue)); border: none; color: white; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; transition: all 0.3s; white-space: nowrap; }
        .add-image-btn:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(6, 182, 212, 0.3); }
        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.8); display: flex; justify-content: center; align-items: center; z-index: 9999; padding: 2rem; }
        .modal-content { background: rgba(30, 41, 59, 0.95); backdrop-filter: blur(20px); border: 1px solid var(--border-glow); border-radius: 1rem; padding: 2rem; max-width: 600px; width: 100%; max-height: 90vh; overflow-y: auto; }
        .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
        .modal-title { color: var(--electric-cyan); font-size: 1.5rem; font-weight: bold; }
        .close-btn { background: transparent; border: none; color: #94a3b8; font-size: 1.5rem; cursor: pointer; transition: all 0.3s; }
        .close-btn:hover { color: #ef4444; transform: rotate(90deg); }
        .category-select-wrapper { display: flex; gap: 0.5rem; align-items: flex-end; }
        .category-select-wrapper > div:first-child { flex: 1; }
        .search-dropdown { z-index: 9999; }

        /* ── NEW: Lightbox ── */
        .lightbox { position: fixed; inset: 0; background: rgba(0,0,0,0.93); z-index: 99999; display: flex; align-items: center; justify-content: center; animation: lbf 0.2s ease; }
        @keyframes lbf { from{opacity:0} to{opacity:1} }
        .lightbox img { max-width: 90vw; max-height: 88vh; object-fit: contain; border-radius: 8px; animation: lbz 0.2s ease; }
        @keyframes lbz { from{transform:scale(0.88);opacity:0} to{transform:scale(1);opacity:1} }
        .lb-close { position: fixed; top: 18px; right: 22px; background: rgba(255,255,255,0.14); border: none; color: #fff; font-size: 26px; cursor: pointer; width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; z-index: 100000; }
        .lb-close:hover { background: rgba(255,255,255,0.28); }

        /* ── NEW: Specs grid ── */
        .specs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
        .spec-card { background: rgba(15,23,42,0.4); border: 1px solid rgba(6,182,212,0.15); border-radius: 0.5rem; padding: 0.75rem; }
        .spec-label { color: #64748b; font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }

        /* ── NEW: Related products ── */
        .rp-box { background: rgba(15,23,42,0.5); border: 1px solid var(--border-glow); border-radius: 0.75rem; overflow: visible; position: relative; }
        .rp-search { width: 100%; background: rgba(15,23,42,0.7); border: none; border-bottom: 1px solid var(--border-glow); color: #fff; padding: 0.6rem 1rem; outline: none; font-size: 0.9rem; }
        .rp-search::placeholder { color: #64748b; }
        .rp-list { max-height: 240px; overflow-y: auto; z-index: 10; position: relative; }
        .rp-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.6rem 1rem; cursor: pointer; transition: background 0.2s; border-bottom: 1px solid rgba(6,182,212,0.08); }
        .rp-item:hover { background: rgba(6,182,212,0.08); }
        .rp-item.selected { background: rgba(6,182,212,0.15); border-left: 3px solid var(--electric-cyan); }
        .rp-img { width: 40px; height: 40px; object-fit: cover; border-radius: 6px; border: 1px solid rgba(6,182,212,0.3); flex-shrink: 0; }
        .rp-info { flex: 1; min-width: 0; }
        .rp-name { font-size: 0.85rem; font-weight: 600; color: #e2e8f0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .rp-meta { font-size: 0.75rem; color: #64748b; }
        .rp-check { width: 18px; height: 18px; accent-color: var(--electric-cyan); flex-shrink: 0; cursor: pointer; }
        .rp-chips { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.6rem; }
        .rp-chip { background: rgba(6,182,212,0.2); border: 1px solid var(--electric-cyan); color: var(--electric-cyan); padding: 3px 10px; border-radius: 20px; font-size: 0.75rem; display: flex; align-items: center; gap: 6px; }
        .rp-chip button { background: none; border: none; color: var(--electric-cyan); cursor: pointer; font-size: 14px; padding: 0; line-height: 1; }
      `}</style>

      {/* ══ LIGHTBOX ══ */}
      {lightboxImg && (
        <div className="lightbox" onClick={() => setLightboxImg(null)}>
          <button className="lb-close" onClick={() => setLightboxImg(null)}>✕</button>
          <img src={lightboxImg} alt="Full view" onClick={e => e.stopPropagation()} onError={e => e.target.src = 'https://via.placeholder.com/800?text=Error'} />
        </div>
      )}

      <div className="product-container">

        {/* ══ HEADER ══ */}
        <div className="header-card">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div>
              <h1 className="page-title">📦 Product Management</h1>
              <p className="text-muted mb-0">Manage your products, inventory & categories</p>
            </div>
            <button className="btn-primary-custom" onClick={() => { setActiveView('add'); resetForm(); }}>➕ Add New Product</button>
          </div>
          <div className="stats-row">
            <div className="stat-box"><div className="stat-value">{products.length}</div><div className="stat-label">Total Products</div></div>
            <div className="stat-box"><div className="stat-value">{products.filter(p => getStatusFromStock(p.stock) === 'In Stock').length}</div><div className="stat-label">In Stock</div></div>
            <div className="stat-box"><div className="stat-value">{products.filter(p => getStatusFromStock(p.stock) === 'Low Stock').length}</div><div className="stat-label">Low Stock</div></div>
            <div className="stat-box"><div className="stat-value">{categories.length}</div><div className="stat-label">Categories</div></div>
          </div>
        </div>

        {error && <div className="error-message">⚠️ {error}</div>}

        {/* ══ TABS ══ */}
        <div className="tab-buttons">
          <button className={`tab-btn ${activeView === 'list' ? 'active' : ''}`} onClick={() => setActiveView('list')}>📋 Product List</button>
          <button className={`tab-btn ${activeView === 'add' ? 'active' : ''}`} onClick={() => { setActiveView('add'); resetForm(); }}>➕ Add Product</button>
          {activeView === 'edit' && <button className="tab-btn active">✏️ Edit Product</button>}
        </div>

        {/* ══════════════ LIST VIEW ══════════════ */}
        {activeView === 'list' && (
          <>
            <div className="controls-card">
              <div className="row g-3">
                <div className="col-md-6">
                  <input type="text" className="search-input w-100" placeholder="🔍 Search products by name or SKU..."
                    value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                </div>
                <div className="col-md-3">
                  <select className="form-select" value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
                    <option value="all">All Categories</option>
                    {categories.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                  </select>
                </div>
                <div className="col-md-1">
                  <button className="btn-outline-custom w-100" onClick={fetchProducts}>🔄 Refresh</button>
                </div>
                <div className="col-md-2">
                  <button className="btn-outline-custom w-100" style={{ color: '#10b981', borderColor: '#10b981' }}
                    onClick={() => {
                      if (filteredProducts.length === 0) { alert('No products to download'); return; }
                      exportToCSV(filteredProducts, 'products', ['id', 'name', 'sku', 'category_name', 'price', 'old_price', 'stock', 'status']);
                    }}>⬇️ Download</button>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="loading-spinner">⏳ Loading products...</div>
            ) : (
              <div className="products-table-card">
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Product</th>
                        <th>SKU</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Variants</th>
                        <th>Images</th>
                        <th>Sections</th>
                        <th>Related</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map(product => (
                        <tr key={product.id}>
                          {/* ── Thumbnail click to zoom ── */}
                          <td>
                            {product.image
                              ? <img src={getImageUrl(product.image)} alt={product.name}
                                  style={{ width: 52, height: 52, objectFit: 'cover', borderRadius: 8, border: '1.5px solid rgba(6,182,212,0.3)', cursor: 'pointer' }}
                                  onClick={() => setLightboxImg(getImageUrl(product.image))}
                                  onError={e => e.target.style.display = 'none'} title="Click to zoom" />
                              : <span style={{ fontSize: 26 }}>📷</span>}
                          </td>
                          <td><div className="product-name">{product.name}</div></td>
                          <td><span className="product-sku">{product.sku}</span></td>
                          <td><span className="badge bg-secondary">{product.category_name}</span></td>
                          <td className="fw-bold">₹{product.price}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <span className={`stock-indicator ${product.stock > 20 ? 'stock-high' : product.stock > 0 ? 'stock-medium' : 'stock-low'}`}></span>
                              <span>{product.stock}</span>
                            </div>
                            <span className={`badge bg-${getStatusBadge(getStatusFromStock(product.stock))} mt-1`}>{getStatusFromStock(product.stock)}</span>
                          </td>
                          <td>
                            {product.variants && Object.keys(product.variants).map((type, i) => (
                              <span key={i} className="badge bg-info me-1 mb-1">{type}: {product.variants[type].length}</span>
                            ))}
                          </td>
                          <td>
                            <span className="badge bg-primary" style={{ cursor: (product.images_count || product.image) ? 'pointer' : 'default' }}
                              onClick={() => {
                                const sectionImage = (product.images && product.images.length > 0) ? product.images[0] : product.image;
                                if (sectionImage) setLightboxImg(getImageUrl(sectionImage));
                              }}>
                              {product.images_count || (product.image ? 1 : 0)} images
                            </span>
                          </td>
                          <td>
                            {(() => {
                              let secs = [];
                              try { secs = product.home_sections ? (typeof product.home_sections === 'string' ? JSON.parse(product.home_sections) : product.home_sections) : []; } catch {}
                              if (!Array.isArray(secs)) secs = [];
                              return secs.length > 0
                                ? secs.map(s => <span key={s} className="badge bg-secondary me-1">{s.replace('_', ' ')}</span>)
                                : <span className="text-muted">—</span>;
                            })()}
                          </td>
                          <td>
                            {(() => {
                              let rp = [];
                              try { rp = product.related_products ? (typeof product.related_products === 'string' ? JSON.parse(product.related_products) : product.related_products) : []; } catch {}
                              return rp.length > 0
                                ? <span className="badge bg-info">{rp.length} linked</span>
                                : <span className="text-muted" style={{ fontSize: '.8rem' }}>—</span>;
                            })()}
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <Link className="action-btn" to={`/product/${product.seo_url || product.slug || product.id}`} target="_blank" rel="noreferrer" title="View">👁️</Link>
                              <button className="action-btn" onClick={() => handleEdit(product)} title="Edit">✏️</button>
                              <button className="action-btn delete" onClick={() => handleDelete(product.id)} title="Delete">🗑️</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {filteredProducts.length === 0 && (
                  <div className="text-center py-5 text-muted">
                    <div style={{ fontSize: '3rem' }}>📭</div>
                    <p className="mt-3">No products found</p>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* ══════════════ ADD / EDIT FORM ══════════════ */}
        {(activeView === 'add' || activeView === 'edit') && (
          <div className="form-card">
            <div className="row">

              {/* ─── LEFT COLUMN ─── */}
              <div className="col-lg-8">

                {/* Basic Info */}
                <div className="form-section">
                  <h3 className="form-section-title">📝 Basic Information</h3>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Product Name *</label>
                      <input type="text" className="form-control" placeholder="Enter product name"
                        value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">SKU *</label>
                      <input type="text" className="form-control" placeholder="e.g., PROD-001"
                        value={formData.sku} onChange={e => setFormData({ ...formData, sku: e.target.value })} />
                    </div>
                    <div className="col-12">
                      <label className="form-label">
                        Category <span style={{color: '#ef4444', fontWeight: 'bold'}}>*</span>
                      </label>
                      <div className="category-select-wrapper">
                        <div>
                          <select className="form-select" value={formData.category_id}
                            onChange={e => setFormData({ ...formData, category_id: e.target.value })}
                            style={{ borderColor: !formData.category_id ? 'rgba(239, 68, 68, 0.5)' : 'rgba(6, 182, 212, 0.3)', borderWidth: !formData.category_id ? '2px' : '1px' }}>
                            <option value="" style={{color: '#ef4444'}}>⚠️ Please select a category...</option>
                            {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                          </select>
                          {!formData.category_id && <small style={{color: '#ef4444', display: 'block', marginTop: '0.4rem'}}>⚠️ Category is required</small>}
                        </div>
                        <button type="button" className="btn-success-custom" onClick={() => setShowCategoryModal(true)}>➕ New Category</button>
                      </div>
                    </div>
                    {formData.category_id && (
                      <div className="col-12">
                        <label className="form-label">Subcategory <span style={{color: '#999', fontSize: '0.9em'}}>(optional)</span></label>
                        <select className="form-select" value={formData.subcategory_id}
                          onChange={e => setFormData({ ...formData, subcategory_id: e.target.value })}
                          style={{ borderColor: 'rgba(6, 182, 212, 0.3)' }}>
                          <option value="">No Subcategory</option>
                          {subcategories.map(subcat => <option key={subcat.id} value={subcat.id}>{subcat.name}</option>)}
                        </select>
                      </div>
                    )}
                    <div className="col-12">
                      <label className="form-label">Brand</label>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <div style={{ flex: 1 }}>
                          <select className="form-select" value={formData.brand_id}
                            onChange={e => setFormData({ ...formData, brand_id: e.target.value })}>
                            <option value="">Select Brand (optional)</option>
                            {brands && brands.length > 0 && brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                          </select>
                        </div>
                        <button type="button" className="btn-success-custom"
                          onClick={() => window.location.href = '/admin/brands'}>➕ New Brand</button>
                      </div>
                    </div>

                    {/* ── NEW: Brand Logo ── */}
                    <div className="col-12">
                      <label className="form-label">Brand Logo URL</label>
                      <input type="text" className="form-control" placeholder="https://example.com/brand-logo.png"
                        value={formData.brand_logo} onChange={e => setFormData({ ...formData, brand_logo: e.target.value })} />
                      {formData.brand_logo && (
                        <img src={formData.brand_logo} alt="Brand logo"
                          style={{ height: 34, marginTop: 6, objectFit: 'contain', border: '1px solid rgba(6,182,212,0.3)', borderRadius: 6, padding: '3px 8px', background: 'rgba(255,255,255,0.05)' }}
                          onError={e => e.target.style.display = 'none'} />
                      )}
                    </div>

                    <div className="col-md-4">
                      <label className="form-label">Price (₹) *</label>
                      <input type="number" className="form-control" placeholder="0.00"
                        value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Stock Quantity *</label>
                      <input type="number" className="form-control" placeholder="0"
                        value={formData.stock} onChange={e => setFormData({ ...formData, stock: e.target.value })} />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Old Price (₹)</label>
                      <input type="number" className="form-control" placeholder="0.00"
                        value={formData.old_price} onChange={e => setFormData({ ...formData, old_price: e.target.value })} />
                    </div>

                    <div className="col-12">
                      <label className="form-label">Homepage Sections</label>
                      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                        {[
                          { key: 'lightning_deals', label: '⚡ Lightning Deals' },
                          { key: 'featured_products', label: '⭐ Featured Products' }
                        ].map(s => (
                          <label key={s.key} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                            <input type="checkbox" checked={(formData.home_sections || []).includes(s.key)}
                              onChange={e => {
                                const copy = [...(formData.home_sections || [])];
                                if (e.target.checked) { if (!copy.includes(s.key)) copy.push(s.key); }
                                else { const i = copy.indexOf(s.key); if (i !== -1) copy.splice(i, 1); }
                                setFormData({ ...formData, home_sections: copy });
                              }} />
                            <span>{s.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div className="col-12">
                      <label className="form-label">Description</label>
                      <textarea className="form-control" rows="4" placeholder="Product description..."
                        value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}></textarea>
                    </div>
                  </div>
                </div>

                {/* ══ NEW: TECHNICAL SPECIFICATIONS ══ */}
                <div className="form-section">
                  <h3 className="form-section-title">⚡ Technical Specifications</h3>
                  <small style={{ color: '#94a3b8', display: 'block', marginBottom: '0.75rem' }}>
                    These appear in the <strong style={{ color: '#06b6d4' }}>Specifications Table</strong> on the product detail page
                  </small>
                  <div className="specs-grid">
                    {[
                      { key: 'operation_mode',    label: '⚡ Operation Mode',    ph: 'e.g., ON-OFF, Dimmer' },
                      { key: 'current_rating',    label: '🔌 Current Rating',    ph: 'e.g., 6 Amps, 16 Amps' },
                      { key: 'operating_voltage', label: '⚡ Operating Voltage', ph: 'e.g., 230 Volts' },
                      { key: 'connector_type',    label: '🔧 Connector Type',    ph: 'e.g., Screw, Push-in' },
                      { key: 'power',             label: '💡 Power',             ph: 'e.g., 10W, 100W' },
                      { key: 'material',          label: '🧱 Material',          ph: 'e.g., Polycarbonate' },
                      { key: 'weight',            label: '⚖️ Weight',            ph: 'e.g., 50g, 1.2 kg' },
                      { key: 'dimensions',        label: '📐 Dimensions',        ph: 'e.g., 10 x 5 x 3 cm' },
                    ].map(sp => (
                      <div key={sp.key} className="spec-card">
                        <div className="spec-label">{sp.label}</div>
                        <input type="text" className="form-control" placeholder={sp.ph}
                          value={formData[sp.key] || ''}
                          onChange={e => setFormData({ ...formData, [sp.key]: e.target.value })} />
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: '0.75rem', padding: '0.6rem 1rem', background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)', borderRadius: '0.5rem', fontSize: '0.82rem', color: '#94a3b8' }}>
                    💡 <strong style={{ color: '#06b6d4' }}>Tip:</strong> Fill only relevant fields. Empty fields won't show on product page.
                  </div>
                </div>

                {/* ══ NEW: RELATED PRODUCTS ══ */}
                <div className="form-section">
                  <h3 className="form-section-title">🔗 Related Products</h3>
                  <small style={{ color: '#94a3b8', display: 'block', marginBottom: '0.75rem' }}>
                    Select products to show in <strong style={{ color: '#06b6d4' }}>"You Might Also Like"</strong> on the product detail page
                  </small>
                  {(formData.related_products || []).length > 0 && (
                    <div className="rp-chips">
                      {(formData.related_products || []).map(pid => {
                        const p = products.find(x => x.id === pid);
                        return p ? (
                          <div key={pid} className="rp-chip">
                            {p.name.length > 22 ? p.name.slice(0, 22) + '…' : p.name}
                            <button onClick={() => toggleRelated(pid)}>×</button>
                          </div>
                        ) : null;
                      })}
                    </div>
                  )}
                  <div className="rp-box">
                    <input type="text" className="rp-search" placeholder="🔍 Search products to link..."
                      value={relatedSearch} onChange={e => setRelatedSearch(e.target.value)} />
                    <div className="rp-list">
                      {relatedCandidates.length === 0
                        ? <div style={{ padding: '1rem', textAlign: 'center', color: '#64748b', fontSize: '.85rem' }}>
                            {relatedSearch ? 'No products match your search' : 'No other products available'}
                          </div>
                        : relatedCandidates.map(p => {
                            const relatedIds = (formData.related_products || []).map(id => String(id));
                            const isSelected = relatedIds.includes(String(p.id));
                            return (
                              <div key={p.id} className={`rp-item${isSelected ? ' selected' : ''}`} onClick={() => toggleRelated(p.id)}>
                                <input type="checkbox" className="rp-check" checked={isSelected}
                                  onChange={() => toggleRelated(p.id)} onClick={e => e.stopPropagation()} />
                                {p.image
                                  ? <img src={getImageUrl(p.image)} className="rp-img" alt={p.name} onError={e => e.target.style.display = 'none'} />
                                  : <div style={{ width: 40, height: 40, background: 'rgba(6,182,212,0.1)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>📦</div>}
                                <div className="rp-info">
                                  <div className="rp-name">{p.name}</div>
                                  <div className="rp-meta">₹{p.price} · {p.category_name} · {p.sku}</div>
                                </div>
                              </div>
                            );
                          })}
                    </div>
                  </div>
                  <small style={{ color: '#64748b', marginTop: 6, display: 'block' }}>
                    {(formData.related_products || []).length} product(s) selected
                  </small>
                </div>

                {/* ══ VARIATIONS (original) ══ */}
                <div className="form-section">
                  <h3 className="form-section-title">🎨 Variations (title / color / size / price / old_price / image)</h3>
                  <div style={{ marginBottom: 8 }}>
                    {(!formData.variations || formData.variations.length === 0) && (
                      <small className="text-muted">No variations yet. Add variants like {`{title, color, size, price, old_price, image}`}</small>
                    )}
                    {(formData.variations || []).map((v, idx) => (
                      <div key={idx} style={{ marginBottom: 8, background: 'rgba(15,23,42,0.4)', padding: 10, borderRadius: 8, border: '1px solid rgba(6,182,212,0.15)' }}>
                        {/* Row 1: Title, Color, Size, Price, Old Price */}
                        <div style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
                          <input className="form-control" placeholder="Title" value={v.title || ''}
                            onChange={e => { const c = [...formData.variations]; c[idx].title = e.target.value; setFormData({ ...formData, variations: c }); }} />
                          <input className="form-control" placeholder="Color" value={v.color || ''}
                            onChange={e => { const c = [...formData.variations]; c[idx].color = e.target.value; setFormData({ ...formData, variations: c }); }} />
                          <input className="form-control" placeholder="Size" value={v.size || ''}
                            onChange={e => { const c = [...formData.variations]; c[idx].size = e.target.value; setFormData({ ...formData, variations: c }); }} />
                          <input className="form-control" placeholder="Price" type="number" value={v.price || ''}
                            onChange={e => { const c = [...formData.variations]; c[idx].price = e.target.value; setFormData({ ...formData, variations: c }); }} />
                          <input className="form-control" placeholder="Old Price" type="number" value={v.old_price || ''}
                            onChange={e => { const c = [...formData.variations]; c[idx].old_price = e.target.value; setFormData({ ...formData, variations: c }); }} />
                        </div>
                        {/* Row 2: File Input, Image Preview, Remove Button */}
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          <input type="file" accept="image/*" onChange={e => handleVariationImageUpload(e, idx)} style={{ fontSize: '0.75rem', color: '#94a3b8', flex: 1 }} />
                          {v.image && (
                            <img src={getImageUrl(v.image)} alt="var"
                              style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 6, cursor: 'pointer', border: '1px solid rgba(6,182,212,0.3)', flexShrink: 0 }}
                              onClick={() => setLightboxImg(getImageUrl(v.image))}
                              onError={e => e.target.style.display = 'none'} />
                          )}
                          <button type="button" className="btn-outline-custom" style={{ whiteSpace: 'nowrap', fontSize: '0.8rem', flexShrink: 0 }}
                            onClick={() => setFormData({ ...formData, variations: formData.variations.filter((_, i) => i !== idx) })}>
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button type="button" className="btn-success-custom"
                    onClick={() => setFormData({ ...formData, variations: [...(formData.variations || []), { title: '', color: '', size: '', price: '', old_price: '', image: '' }] })}>
                    ➕ Add Variation
                  </button>
                </div>

              </div>{/* end col-lg-8 */}

              {/* ─── RIGHT COLUMN ─── */}
              <div className="col-lg-4">

                {/* ── Featured Image ── */}
                <div className="form-section">
                  <h3 className="form-section-title">⭐ Featured Image</h3>
                  <div className="add-image-section mb-3">
                    <label className="form-label">Upload Featured Image</label>
                    <input type="file" className="form-control" accept="image/*" onChange={(e) => handleImageUpload(e, true)} disabled={uploadingImage} />
                    {uploadingImage && <small className="text-warning d-block mt-2">⏳ Uploading image...</small>}
                    <small className="text-muted mt-2 d-block">Max size: 5MB | JPG, PNG, WebP</small>
                  </div>

                  {imageURLs.length > 0 ? (
                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', border: '2px solid #059669', cursor: 'pointer' }}
                        onClick={() => setLightboxImg(getImageUrl(imageURLs[0]))}>
                        <img src={getImageUrl(imageURLs[0])} alt="Featured" style={{ width: '100%', height: 200, objectFit: 'cover' }}
                          onError={e => e.target.src = 'https://via.placeholder.com/300x200?text=Image+Error'} />
                        <div style={{ position: 'absolute', top: 6, left: 6, background: '#059669', color: '#fff', padding: '2px 8px', borderRadius: 20, fontSize: '0.65rem', fontWeight: 'bold' }}>⭐ FEATURED</div>
                        <div style={{ position: 'absolute', bottom: 6, right: 6, background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '2px 8px', borderRadius: 20, fontSize: '0.65rem' }}>🔍 Click to zoom</div>
                      </div>
                      <small className="text-success d-block mt-2">✓ Featured image set ({imageURLs.length} total)</small>
                    </div>
                  ) : (
                    <div className="text-center text-muted py-3" style={{ backgroundColor: '#1e293b', borderRadius: '8px' }}>
                      <div style={{ fontSize: '2rem' }}>📷</div>
                      <small>No featured image yet</small>
                    </div>
                  )}
                </div>

                {/* ── Gallery ── */}
                <div className="form-section">
                  <h3 className="form-section-title">🖼️ Images Gallery</h3>
                  <div className="add-image-section mb-3">
                    <label className="form-label">Add Gallery Images</label>
                    <input type="file" className="form-control" accept="image/*" multiple onChange={(e) => handleImageUpload(e, false)} disabled={uploadingImage} />
                    <small className="text-muted mt-2 d-block">Upload multiple images</small>
                  </div>

                  {imageURLs.length > 1 ? (
                    <div className="image-preview-grid">
                      {imageURLs.map((url, index) => (
                        <div key={index} className="image-preview-card">
                          {index === 0 && <span className="primary-badge">PRIMARY</span>}
                          <img src={getImageUrl(url)} alt={`Gallery ${index + 1}`}
                            onError={e => e.target.src = 'https://via.placeholder.com/150?text=Error'} />
                          <div className="image-preview-overlay">
                            {/* ── NEW: zoom button ── */}
                            <button type="button" className="image-control-btn" onClick={() => setLightboxImg(getImageUrl(url))} title="View full">🔍</button>
                            {index > 0 && <button type="button" className="image-control-btn" onClick={() => moveImageUp(index)} title="Move up">⬆️</button>}
                            {index < imageURLs.length - 1 && <button type="button" className="image-control-btn" onClick={() => moveImageDown(index)} title="Move down">⬇️</button>}
                            <button type="button" className="image-control-btn delete" onClick={() => removeImage(index)} title="Remove">🗑️</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center text-muted py-3" style={{ backgroundColor: '#1e293b', borderRadius: '8px', marginBottom: '1rem' }}>
                      <div style={{ fontSize: '1.5rem' }}>🖼️</div>
                      <small>No gallery images yet</small>
                    </div>
                  )}
                </div>

                {/* ── SEO ── */}
                <div className="form-section">
                  <h3 className="form-section-title">🔍 SEO Optimization</h3>
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label">Meta Title</label>
                      <input type="text" className="form-control" placeholder="e.g., Best LED Lights - 10W Energy Efficient Bulbs"
                        value={formData.meta_title} onChange={e => setFormData({ ...formData, meta_title: e.target.value })} maxLength="255" />
                      <small className="text-muted mt-2 d-block">ℹ️ Max 255 characters.</small>
                    </div>
                    <div className="col-12">
                      <label className="form-label">Meta Description</label>
                      <textarea className="form-control" placeholder="e.g., High-quality LED bulbs..."
                        value={formData.meta_description} onChange={e => setFormData({ ...formData, meta_description: e.target.value })}
                        rows="2" maxLength="500"></textarea>
                      <small className="text-muted mt-2 d-block">ℹ️ Max 500 characters.</small>
                    </div>
                    <div className="col-12">
                      <label className="form-label">Meta Keywords</label>
                      <input type="text" className="form-control" placeholder="e.g., LED bulbs, lights, energy efficient"
                        value={formData.meta_keywords} onChange={e => setFormData({ ...formData, meta_keywords: e.target.value })} maxLength="500" />
                    </div>
                    <div className="col-12">
                      <label className="form-label">SEO-Friendly URL</label>
                      <input type="text" className="form-control" placeholder="e.g., led-bulbs-10w"
                        value={formData.seo_url} 
                        onChange={e => {
                          let value = e.target.value.toLowerCase().trim();
                          // Auto-format: replace spaces and special chars with hyphens
                          value = value.replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
                          setFormData({ ...formData, seo_url: value });
                        }} 
                      />
                      <small className="text-muted mt-2 d-block">ℹ️ Use hyphens, no spaces. Auto-formatted to SEO-friendly URL.</small>
                      {formData.seo_url && (
                        <small className="text-info mt-1 d-block">
                          📝 Preview: <code style={{ background: 'rgba(6,182,212,0.15)', padding: '2px 6px', borderRadius: '3px' }}>
                            /product/{formData.seo_url}
                          </code>
                        </small>
                      )}
                    </div>
                  </div>
                </div>

                {/* ── Filter by Category (original feature) - HIDDEN since category is selected above ── */}
                <div className="form-section" style={{ display: 'none' }}>
                  <label style={{ color: '#94a3b8', fontSize: '0.9rem', display: 'block', marginBottom: '0.75rem', fontWeight: '500' }}>Filter by Category</label>
                  <div style={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', height: '120px', overflowY: 'auto', padding: '10px', display: 'flex', flexWrap: 'wrap', gap: '8px', alignContent: 'flex-start' }}>
                    {categories.length > 0 ? categories.map(cat => (
                      <button key={cat.id} type="button" onClick={() => setFilterCategory(cat.id.toString())}
                        style={{ padding: '8px 12px', backgroundColor: filterCategory === cat.id.toString() ? '#06b6d4' : '#1e293b', color: filterCategory === cat.id.toString() ? '#000' : '#fff', border: filterCategory === cat.id.toString() ? '2px solid #06b6d4' : '1px solid #334155', borderRadius: '6px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: filterCategory === cat.id.toString() ? 'bold' : 'normal', transition: 'all 0.2s' }}>
                        {cat.name}
                      </button>
                    )) : <small style={{ color: '#64748b' }}>No categories available</small>}
                  </div>
                </div>

                {/* ── Submit ── */}
                <div className="d-grid gap-2 mt-2">
                  <button className="btn-primary-custom" onClick={handleSubmit} disabled={loading}>
                    {loading ? '⏳ Processing...' : (activeView === 'edit' ? '💾 Update Product' : '➕ Add Product')}
                  </button>
                  <button className="btn-outline-custom" onClick={() => setActiveView('list')}>❌ Cancel</button>
                </div>

              </div>{/* end col-lg-4 */}
            </div>
          </div>
        )}

        {/* ══ CATEGORY MODAL ══ */}
        {showCategoryModal && (
          <div className="modal-overlay" onClick={() => setShowCategoryModal(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h2 className="modal-title">➕ Create New Category</h2>
                <button className="close-btn" onClick={() => setShowCategoryModal(false)}>✕</button>
              </div>
              <div className="form-section">
                <div className="mb-3">
                  <label className="form-label">Category Name *</label>
                  <input type="text" className="form-control" placeholder="e.g., LED Lights" value={categoryFormData.name}
                    onChange={e => { const name = e.target.value; setCategoryFormData({ ...categoryFormData, name, slug: generateSlug(name) }); }} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Slug *</label>
                  <input type="text" className="form-control" placeholder="led-lights" value={categoryFormData.slug}
                    onChange={e => setCategoryFormData({ ...categoryFormData, slug: e.target.value })} />
                  <small className="text-muted">URL-friendly version of the name</small>
                </div>
                <div className="mb-3">
                  <label className="form-label">Parent Category</label>
                  <select className="form-select" value={categoryFormData.parent_id || ''}
                    onChange={e => setCategoryFormData({ ...categoryFormData, parent_id: e.target.value || null })}>
                    <option value="">None (Main Category)</option>
                    {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Image URL</label>
                  <input type="text" className="form-control" placeholder="https://example.com/category.jpg"
                    value={categoryFormData.image} onChange={e => setCategoryFormData({ ...categoryFormData, image: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Color (CSS)</label>
                  <input type="text" className="form-control" placeholder="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                    value={categoryFormData.color} onChange={e => setCategoryFormData({ ...categoryFormData, color: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea className="form-control" rows="3" placeholder="Category description..."
                    value={categoryFormData.description} onChange={e => setCategoryFormData({ ...categoryFormData, description: e.target.value })}></textarea>
                </div>
                <div className="d-grid gap-2">
                  <button className="btn-primary-custom" onClick={createCategory}>✅ Create Category</button>
                  <button className="btn-outline-custom" onClick={() => setShowCategoryModal(false)}>❌ Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}
