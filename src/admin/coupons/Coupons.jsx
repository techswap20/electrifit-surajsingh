import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';

export default function CouponManagement() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    code: '',
    discount_type: 'percentage',
    discount_value: '',
    max_use: '',
    min_order_amount: '',
    valid_from: '',
    valid_until: '',
    is_active: 1
  });

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/coupons.php`);
      const data = await response.json();
      if (data.success) {
        setCoupons(data.data || []);
      }
    } catch (err) {
      console.error('Error fetching coupons:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (checked ? 1 : 0) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingId 
        ? `${API_BASE_URL}/coupons.php`
        : `${API_BASE_URL}/coupons.php`;

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { ...formData, id: editingId } : formData)
      });

      const result = await response.json();
      if (result.success) {
        alert(editingId ? 'Coupon updated successfully!' : 'Coupon created successfully!');
        fetchCoupons();
        resetForm();
      } else {
        alert('Error: ' + result.message);
      }
    } catch (err) {
      alert('Error saving coupon: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this coupon?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/coupons.php?id=${id}`, {
        method: 'DELETE'
      });
      const result = await response.json();
      if (result.success) {
        alert('Coupon deleted successfully!');
        fetchCoupons();
      }
    } catch (err) {
      alert('Error deleting coupon: ' + err.message);
    }
  };

  const resetForm = () => {
    setFormData({
      code: '',
      discount_type: 'percentage',
      discount_value: '',
      max_use: '',
      min_order_amount: '',
      valid_from: '',
      valid_until: '',
      is_active: 1
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (coupon) => {
    setFormData(coupon);
    setEditingId(coupon.id);
    setShowForm(true);
  };

  return (
    <div style={{ padding: '2rem', minHeight: '100vh', backgroundColor: '#0f172a', color: '#fff', width: '100%', boxSizing: 'border-box' }}>
      <style>{`
        input[type="text"], input[type="email"], input[type="password"], input[type="number"], input[type="date"], textarea, select {
          color: #fff !important;
          background-color: rgba(15, 23, 42, 0.95) !important;
        }
        input[type="text"]::placeholder, input[type="email"]::placeholder, input[type="password"]::placeholder, input[type="number"]::placeholder, input[type="date"]::placeholder, textarea::placeholder {
          color: #94a3b8 !important;
        }
        input::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #fff !important;
        }
        input::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #fff !important;
        }
        select option {
          background: rgba(30, 41, 59, 0.95);
          color: #fff;
        }
      `}</style>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Coupon Management</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: '10px 20px',
            backgroundColor: '#06b6d4',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            marginBottom: '2rem',
            fontSize: '1rem'
          }}
        >
          {showForm ? 'Close Form' : '+ Add New Coupon'}
        </button>

        {showForm && (
          <form onSubmit={handleSubmit} style={{
            backgroundColor: '#1e293b',
            padding: '2rem',
            borderRadius: '12px',
            marginBottom: '2rem',
            border: '1px solid rgba(6, 182, 212, 0.2)'
          }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Coupon Code *</label>
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  placeholder="e.g., SAVE50"
                  style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: '#0f172a',
                    color: '#fff',
                    border: '1px solid #334155',
                    borderRadius: '6px',
                    marginTop: '0.5rem'
                  }}
                  required
                />
              </div>
              <div>
                <label>Discount Type *</label>
                <select
                  name="discount_type"
                  value={formData.discount_type}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: '#0f172a',
                    color: '#fff',
                    border: '1px solid #334155',
                    borderRadius: '6px',
                    marginTop: '0.5rem'
                  }}
                >
                  <option value="percentage">Percentage (%)</option>
                  <option value="fixed">Fixed Amount (₹)</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Discount Value *</label>
                <input
                  type="number"
                  name="discount_value"
                  value={formData.discount_value}
                  onChange={handleChange}
                  placeholder="e.g., 50"
                  style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: '#0f172a',
                    color: '#fff',
                    border: '1px solid #334155',
                    borderRadius: '6px',
                    marginTop: '0.5rem'
                  }}
                  required
                />
              </div>
              <div>
                <label>Max Usage Limit</label>
                <input
                  type="number"
                  name="max_use"
                  value={formData.max_use}
                  onChange={handleChange}
                  placeholder="e.g., 100"
                  style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: '#0f172a',
                    color: '#fff',
                    border: '1px solid #334155',
                    borderRadius: '6px',
                    marginTop: '0.5rem'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Minimum Order Amount (₹)</label>
                <input
                  type="number"
                  name="min_order_amount"
                  value={formData.min_order_amount}
                  onChange={handleChange}
                  placeholder="e.g., 500"
                  style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: '#0f172a',
                    color: '#fff',
                    border: '1px solid #334155',
                    borderRadius: '6px',
                    marginTop: '0.5rem'
                  }}
                />
              </div>
              <div>
                <label>Valid From</label>
                <input
                  type="datetime-local"
                  name="valid_from"
                  value={formData.valid_from}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: '#0f172a',
                    color: '#fff',
                    border: '1px solid #334155',
                    borderRadius: '6px',
                    marginTop: '0.5rem'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Valid Until</label>
                <input
                  type="datetime-local"
                  name="valid_until"
                  value={formData.valid_until}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: '#0f172a',
                    color: '#fff',
                    border: '1px solid #334155',
                    borderRadius: '6px',
                    marginTop: '0.5rem'
                  }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginTop: '1.5rem' }}>
                <input
                  type="checkbox"
                  name="is_active"
                  checked={formData.is_active}
                  onChange={handleChange}
                  id="is_active"
                  style={{ marginRight: '10px', cursor: 'pointer' }}
                />
                <label htmlFor="is_active" style={{ cursor: 'pointer' }}>Active</label>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                type="submit"
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#10b981',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '1rem'
                }}
              >
                {editingId ? 'Update Coupon' : 'Create Coupon'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#6b7280',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '1rem'
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <p>Loading coupons...</p>
        ) : (
          <div style={{
            overflowX: 'auto',
            backgroundColor: '#1e293b',
            borderRadius: '12px',
            border: '1px solid rgba(6, 182, 212, 0.2)'
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #334155' }}>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Code</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Type</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Value</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map(coupon => (
                  <tr key={coupon.id} style={{ borderBottom: '1px solid #334155' }}>
                    <td style={{ padding: '1rem' }}><strong>{coupon.code}</strong></td>
                    <td style={{ padding: '1rem' }}>{coupon.discount_type === 'percentage' ? '%' : '₹'}</td>
                    <td style={{ padding: '1rem' }}>{coupon.discount_value}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        backgroundColor: coupon.is_active ? '#10b981' : '#6b7280',
                        fontSize: '0.75rem'
                      }}>
                        {coupon.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <button
                        onClick={() => handleEdit(coupon)}
                        style={{
                          marginRight: '8px',
                          padding: '6px 12px',
                          backgroundColor: '#3b82f6',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '0.875rem'
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(coupon.id)}
                        style={{
                          padding: '6px 12px',
                          backgroundColor: '#ef4444',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '0.875rem'
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {coupons.length === 0 && <p style={{ padding: '2rem', textAlign: 'center' }}>No coupons found</p>}
          </div>
        )}
    </div>
  );
}
