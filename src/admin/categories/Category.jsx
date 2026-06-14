import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';
import { getImageUrl } from '../../utils/imageHelper';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState('');
  const [showSubcategoryModal, setShowSubcategoryModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [subcategoryName, setSubcategoryName] = useState('');
  const [subcategoryDesc, setSubcategoryDesc] = useState('');
  const [submittingSubcategory, setSubmittingSubcategory] = useState(false);
  const [editSubcategoryMode, setEditSubcategoryMode] = useState(false);
  const [editSubcategoryId, setEditSubcategoryId] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [currentCategory, setCurrentCategory] = useState({
    id: '',
    name: '',
    slug: '',
    image_url: '',
    description: '',
    parent_id: null
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      console.log('Fetching admin categories from:', `${API_BASE_URL}/categories.php?subcategories=true`);
      const response = await fetch(`${API_BASE_URL}/categories.php?subcategories=true`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      console.log('Admin Categories response:', data);
      if (data.success && data.data) {
        console.log('Setting admin categories:', data.data.length);
        setCategories(data.data);
      }
    } catch (error) {
      console.error('❌ Error fetching admin categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/avif'];
    if (!validTypes.includes(file.type)) {
      alert('Please select a valid image file (JPG, PNG, GIF, WebP, or AVIF)');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('folder', 'categories');

      console.log('Uploading image to:', `${API_BASE_URL}/upload-category.php`);
      const response = await fetch(`${API_BASE_URL}/upload-category.php`, {
        method: 'POST',
        body: formData
      });

      const data = await response.json();
      console.log('Upload response:', data);

      if (data.success) {
        const imagePath = data.path || data.url;
        console.log('Setting image_url to:', imagePath);
        setCurrentCategory(prev => ({
          ...prev,
          image_url: imagePath
        }));
        setImagePreview(getImageUrl(imagePath));
        alert('✅ Image uploaded successfully!');
      } else {
        alert('❌ Error uploading image: ' + data.message);
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('❌ Failed to upload image: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log('Submitting category:', currentCategory);

    try {
      const method = editMode ? 'PUT' : 'POST';
      const payload = {
        ...currentCategory,
        id: currentCategory.id,
        image_url: currentCategory.image_url || null,
        parent_id: currentCategory.parent_id || null
      };
      console.log('Payload:', payload);

      const response = await fetch(`${API_BASE_URL}/categories.php`, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      console.log('Server response:', data);

      if (data.success) {
        alert(editMode ? '✅ Category updated!' : '✅ Category created!');
        fetchCategories();
        setShowModal(false);
        resetForm();
      } else {
        alert('❌ Error: ' + data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('❌ Failed to save category: ' + error.message);
    }
  };

  const handleEdit = (category) => {
    console.log('Editing category:', category);
    setEditMode(true);
    setCurrentCategory({
      ...category,
      parent_id: category.parent_id ? category.parent_id : null
    });
    setImagePreview(getImageUrl(category.image_url || category.image || ''));
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/categories.php?id=${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.success) {
        alert('Category deleted!');
        fetchCategories();
      } else {
        alert('Error: ' + data.message);
      }
    } catch (error) {
      console.error('Error deleting category:', error);
      alert('Failed to delete category');
    }
  };

  const resetForm = () => {
    setCurrentCategory({
      id: '',
      name: '',
      slug: '',
      image_url: '',
      description: '',
      parent_id: null
    });
    setImagePreview('');
  };

  const handleAddNew = () => {
    setEditMode(false);
    resetForm();
    setShowModal(true);
  };

  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  // Subcategory handlers
  const handleAddSubcategory = (category) => {
    setSelectedCategory(category);
    setShowSubcategoryModal(true);
    setSubcategoryName('');
    setSubcategoryDesc('');
  };

  const handleCreateSubcategory = async (e) => {
    e.preventDefault();

    if (!subcategoryName.trim()) {
      alert('Please enter a subcategory name');
      return;
    }

    setSubmittingSubcategory(true);

    try {
      const response = await fetch(`${API_BASE_URL}/subcategories.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          category_id: selectedCategory.id,
          name: subcategoryName,
          description: subcategoryDesc
        })
      });

      const data = await response.json();

      if (data.success) {
        alert('Subcategory created!');
        fetchCategories();
        setShowSubcategoryModal(false);
        setSubcategoryName('');
        setSubcategoryDesc('');
      } else {
        alert('Error: ' + data.message);
      }
    } catch (error) {
      console.error('Error creating subcategory:', error);
      alert('Failed to create subcategory');
    } finally {
      setSubmittingSubcategory(false);
    }
  };

  const handleDeleteSubcategory = async (subcategoryId, categoryId) => {
    if (!window.confirm('Delete this subcategory?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/subcategories.php?id=${subcategoryId}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.success) {
        alert('Subcategory deleted!');
        fetchCategories();
      } else {
        alert('Error: ' + data.message);
      }
    } catch (error) {
      console.error('Error deleting subcategory:', error);
      alert('Failed to delete subcategory');
    }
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

        .add-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(6, 182, 212, 0.3);
        }

        .category-table-card {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1.5rem;
          width: 100%;
          overflow-x: auto;
        }

        .table {
          color: #fff;
          margin-bottom: 0;
          background: transparent !important;
        }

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
          padding: 1rem !important;
          vertical-align: middle;
          color: #e2e8f0 !important;
          background: transparent !important;
        }

        .table tbody tr:nth-child(even) {
          background: rgba(15, 23, 42, 0.6) !important;
        }

        .table tbody tr:nth-child(even):hover {
          background: rgba(30, 41, 59, 0.95) !important;
        }

        .category-img {
          width: 50px;
          height: 50px;
          border-radius: 0.5rem;
          object-fit: cover;
          border: 2px solid rgba(6, 182, 212, 0.3);
        }

        .category-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .category-name {
          font-weight: 600;
          color: #e2e8f0;
        }

        .category-slug {
          font-size: 0.85rem;
          color: #06b6d4;
          font-family: 'Courier New', monospace;
        }

        .badge-count {
          display: inline-block;
          background: rgba(6, 182, 212, 0.2);
          border: 1px solid rgba(6, 182, 212, 0.4);
          color: #06b6d4;
          padding: 0.35rem 0.75rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .icon-btn {
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.3);
          color: #06b6d4;
          padding: 0.5rem 0.75rem;
          border-radius: 0.4rem;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.3rem;
          text-decoration: none;
        }

        .icon-btn:hover {
          background: rgba(6, 182, 212, 0.2);
          border-color: rgba(6, 182, 212, 0.6);
          color: #fff;
        }

        .icon-btn.danger {
          color: #ef4444;
          border-color: rgba(239, 68, 68, 0.3);
        }

        .icon-btn.danger:hover {
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.6);
        }

        .subcategory-row {
          display: none;
        }

        .subcategory-row.show {
          display: table-row;
        }

        .subcategory-content {
          padding: 1.5rem !important;
          background: rgba(15, 23, 42, 0.9) !important;
          border-left: 4px solid var(--electric-cyan);
        }

        .subcategory-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 0.5rem;
        }

        .subcategory-table thead {
          background: rgba(30, 41, 59, 0.8);
        }

        .subcategory-table th {
          color: #06b6d4;
          font-weight: 600;
          padding: 0.75rem;
          border-bottom: 1px solid rgba(6, 182, 212, 0.3);
          font-size: 0.85rem;
          text-align: left;
        }

        .subcategory-table td {
          padding: 0.75rem;
          border-bottom: 1px solid rgba(6, 182, 212, 0.1);
          color: #cbd5e1;
        }

        .subcategory-table tbody tr:hover {
          background: rgba(30, 41, 59, 0.5);
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .modal-content {
          background: rgba(30, 41, 59, 0.95);
          border: 1px solid var(--border-glow);
          padding: 2rem;
          border-radius: 1rem;
          max-width: 600px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }

        .modal-title {
          color: #e2e8f0;
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          color: #cbd5e1;
          font-weight: 600;
          margin-bottom: 0.5rem;
          display: block;
        }

        .form-control {
          width: 100%;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.3);
          color: #e2e8f0;
          padding: 0.75rem;
          border-radius: 0.5rem;
          font-family: inherit;
          transition: all 0.2s;
        }

        .form-control:focus {
          outline: none;
          border-color: var(--electric-cyan);
          background: rgba(15, 23, 42, 0.95);
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.1);
        }

        .form-control::-webkit-input-placeholder {
          color: #64748b;
        }

        .form-control::placeholder {
          color: #64748b;
        }

        .form-control::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset;
          -webkit-text-fill-color: #e2e8f0;
        }

        .form-control::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset;
          -webkit-text-fill-color: #e2e8f0;
        }

        textarea.form-control {
          color: #e2e8f0 !important;
        }

        select.form-control {
          color: #e2e8f0 !important;
        }

        select.form-control option {
          background: rgba(30, 41, 59, 0.95);
          color: #e2e8f0;
        }

        .btn-group {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn {
          flex: 1;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(6, 182, 212, 0.3);
        }

        .btn-secondary {
          background: rgba(30, 41, 59, 0.8);
          color: #cbd5e1;
          border: 1px solid rgba(6, 182, 212, 0.3);
        }

        .btn-secondary:hover {
          background: rgba(30, 41, 59, 0.95);
          border-color: rgba(6, 182, 212, 0.6);
        }

        .loading-spinner {
          text-align: center;
          padding: 3rem;
          color: var(--electric-cyan);
          font-size: 1.2rem;
        }

        .expand-btn {
          background: none;
          border: none;
          color: #06b6d4;
          cursor: pointer;
          font-size: 1.2rem;
          padding: 0;
          transition: transform 0.3s;
        }

        .expand-btn.active {
          transform: rotate(180deg);
        }

        @media (max-width: 768px) {
          .admin-container {
            padding: 1rem;
          }

          .table {
            font-size: 0.85rem;
          }

          .category-img {
            width: 40px;
            height: 40px;
          }

          .action-buttons {
            flex-wrap: wrap;
          }
        }
      `}</style>

      <div className="admin-container">
        <div className="top-navbar">
          <div>
            <h1 className="page-title">📁 Category Management</h1>
          </div>
          <button className="add-btn" onClick={handleAddNew}>
            ➕ Add New Category
          </button>
        </div>

        {loading ? (
          <div className="loading-spinner">⏳ Loading categories...</div>
        ) : (
          <div className="category-table-card">
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th style={{ width: '30px' }}></th>
                    <th style={{ width: '80px' }}>Image</th>
                    <th style={{ width: '200px' }}>Category Name</th>
                    <th style={{ width: '150px' }}>Slug</th>
                    <th style={{ width: '100px' }}>Products</th>
                    <th style={{ width: '120px' }}>Subcategories</th>
                    <th style={{ width: '150px' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category) => (
                    <React.Fragment key={category.id}>
                      <tr>
                        <td>
                          <button
                            className={`expand-btn ${expandedCategory === category.id ? 'active' : ''}`}
                            onClick={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
                            title={expandedCategory === category.id ? 'Collapse' : 'Expand'}
                          >
                            ▼
                          </button>
                        </td>
                        <td>
                          {(category.image_url || category.image) ? (
                            <img src={getImageUrl(category.image_url || category.image)} alt={category.name} className="category-img" />
                          ) : (
                            <div className="category-img" style={{ background: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>No Image</div>
                          )}
                        </td>
                        <td>
                          <div className="category-info">
                            <span className="category-name">{category.name}</span>
                            {category.description && <small style={{ color: '#94a3b8' }}>{category.description}</small>}
                          </div>
                        </td>
                        <td>
                          <code className="category-slug">{category.slug}</code>
                        </td>
                        <td>
                          <span className="badge-count">{category.product_count || 0}</span>
                        </td>
                        <td>
                          <span className="badge-count">{category.subcategories?.length || 0}</span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="icon-btn"
                              onClick={() => handleEdit(category)}
                              title="Edit"
                            >
                              ✏️ Edit
                            </button>
                            <button
                              className="icon-btn"
                              onClick={() => handleAddSubcategory(category)}
                              title="Add Subcategory"
                              style={{ color: '#06b6d4' }}
                            >
                              ➕ Subcategory
                            </button>
                            <button
                              className="icon-btn danger"
                              onClick={() => handleDelete(category.id)}
                              title="Delete"
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>

                      {expandedCategory === category.id && category.subcategories && category.subcategories.length > 0 && (
                        <tr className="subcategory-row show">
                          <td colSpan="7">
                            <div className="subcategory-content">
                              <h6 style={{ marginBottom: '1rem', color: '#06b6d4', fontWeight: '600' }}>Subcategories</h6>
                              <table className="subcategory-table">
                                <thead>
                                  <tr>
                                    <th>Name</th>
                                    <th style={{ width: '100px' }}>Products</th>
                                    <th style={{ width: '120px' }}>Slug</th>
                                    <th style={{ width: '80px' }}>Actions</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {category.subcategories.map((sub) => (
                                    <tr key={sub.id}>
                                      <td>{sub.name}</td>
                                      <td><span className="badge-count">{sub.product_count || 0}</span></td>
                                      <td><code style={{ color: '#06b6d4', fontSize: '0.8rem' }}>{sub.slug}</code></td>
                                      <td style={{ display: 'flex', gap: '0.4rem' }}>
                                        <button
                                          className="icon-btn"
                                          onClick={() => {
                                            setSelectedCategory(category);
                                            setSubcategoryName(sub.name);
                                            setSubcategoryDesc(sub.description || '');
                                            setEditSubcategoryMode(true);
                                            setEditSubcategoryId(sub.id);
                                            setShowSubcategoryModal(true);
                                          }}
                                          title="Edit"
                                          style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}
                                        >
                                          ✏️
                                        </button>
                                        <button
                                          className="icon-btn danger"
                                          onClick={() => handleDeleteSubcategory(sub.id, category.id)}
                                          title="Delete"
                                          style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}
                                        >
                                          🗑️
                                        </button>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {showModal && (
          <div className="modal-overlay" onClick={() => !editMode && setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2 className="modal-title">
                {editMode ? '✏️ Edit Category' : '➕ Add New Category'}
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Category Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g., Lighting"
                    value={currentCategory.name}
                    onChange={(e) => setCurrentCategory({...currentCategory, name: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Slug *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g., lighting"
                    value={currentCategory.slug}
                    onChange={(e) => setCurrentCategory({...currentCategory, slug: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Parent Category</label>
                  <select
                    className="form-control"
                    value={currentCategory.parent_id || ''}
                    onChange={(e) => setCurrentCategory({
                      ...currentCategory,
                      parent_id: e.target.value ? parseInt(e.target.value, 10) : null
                    })}
                  >
                    <option value="">No parent (top-level category)</option>
                    {categories
                      .filter((cat) => cat.id !== currentCategory.id)
                      .map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Category description..."
                    value={currentCategory.description}
                    onChange={(e) => setCurrentCategory({...currentCategory, description: e.target.value})}
                  ></textarea>
                </div>

                <div className="form-group">
                  <label className="form-label">Category Image</label>
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={uploading}
                  />
                  {imagePreview && (
                    <div style={{ marginTop: '1rem' }}>
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        style={{ maxWidth: '200px', borderRadius: '0.5rem', display: 'block' }}
                        onError={(e) => {
                          console.error('Image failed to load:', imagePreview);
                        }}
                      />
                      <small style={{ color: '#64748b', marginTop: '0.5rem', display: 'block' }}>Current image: {imagePreview}</small>
                    </div>
                  )}
                </div>

                <div className="btn-group">
                  <button type="submit" className="btn btn-primary">
                    {editMode ? '✅ Update Category' : '✅ Create Category'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setShowModal(false);
                      resetForm();
                    }}
                  >
                    ✖️ Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showSubcategoryModal && selectedCategory && (
          <div className="modal-overlay" onClick={() => setShowSubcategoryModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2 className="modal-title">
                ➕ Add Subcategory to "{selectedCategory.name}"
              </h2>

              <form onSubmit={handleCreateSubcategory}>
                <div className="form-group">
                  <label className="form-label">Subcategory Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g., LED Bulbs"
                    value={subcategoryName}
                    onChange={(e) => setSubcategoryName(e.target.value)}
                    required
                    autoFocus
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Subcategory description..."
                    value={subcategoryDesc}
                    onChange={(e) => setSubcategoryDesc(e.target.value)}
                  ></textarea>
                </div>

                <div className="btn-group">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submittingSubcategory}
                  >
                    {submittingSubcategory ? '⏳ Creating...' : '✅ Create Subcategory'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowSubcategoryModal(false)}
                    disabled={submittingSubcategory}
                  >
                    ✖️ Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Categories;