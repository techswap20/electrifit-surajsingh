import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';

export default function ShippingManagement() {
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    states: '',
    flat_rate: '',
    free_shipping_threshold: '',
    is_active: 1,
    display_order: 0
  });

  useEffect(() => {
    fetchZones();
  }, []);

  const fetchZones = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/shipping.php`);
      const data = await response.json();
      if (data.success) {
        setZones(data.data || []);
      }
    } catch (err) {
      console.error('Error fetching shipping zones:', err);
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
      const submitData = {
        ...formData,
        states: formData.states.split(',').map(s => s.trim())
      };

      const response = await fetch(`${API_BASE_URL}/shipping.php`, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { ...submitData, id: editingId } : submitData)
      });

      const result = await response.json();
      if (result.success) {
        alert(editingId ? 'Zone updated!' : 'Zone created!');
        fetchZones();
        resetForm();
      } else {
        alert('Error: ' + result.message);
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this shipping zone?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/shipping.php?id=${id}`, {
        method: 'DELETE'
      });
      const result = await response.json();
      if (result.success) {
        alert('Zone deleted!');
        fetchZones();
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      states: '',
      flat_rate: '',
      free_shipping_threshold: '',
      is_active: 1,
      display_order: 0
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (zone) => {
    setFormData({
      ...zone,
      states: Array.isArray(zone.states) ? zone.states.join(', ') : zone.states
    });
    setEditingId(zone.id);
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
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Shipping Zones</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: '10px 20px',
            backgroundColor: '#06b6d4',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            marginBottom: '2rem'
          }}
        >
          {showForm ? 'Close Form' : '+ Add Shipping Zone'}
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
                <label>Zone Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g., North India"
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
                <label>States (comma separated) *</label>
                <input
                  type="text"
                  name="states"
                  value={formData.states}
                  onChange={handleChange}
                  placeholder="e.g., Delhi, Punjab, Haryana"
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
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Flat Shipping Rate (₹) *</label>
                <input
                  type="number"
                  name="flat_rate"
                  value={formData.flat_rate}
                  onChange={handleChange}
                  placeholder="e.g., 100"
                  step="0.01"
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
                <label>Free Shipping Threshold (₹) *</label>
                <input
                  type="number"
                  name="free_shipping_threshold"
                  value={formData.free_shipping_threshold}
                  onChange={handleChange}
                  placeholder="e.g., 500"
                  step="0.01"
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
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
              <input
                type="checkbox"
                name="is_active"
                checked={formData.is_active}
                onChange={handleChange}
                id="is_active"
                style={{ cursor: 'pointer' }}
              />
              <label htmlFor="is_active" style={{ cursor: 'pointer' }}>Active</label>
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
                  cursor: 'pointer'
                }}
              >
                {editingId ? 'Update Zone' : 'Create Zone'}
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
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <p>Loading zones...</p>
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
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Zone Name</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>States</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Rate</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Free Above</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {zones.map(zone => (
                  <tr key={zone.id} style={{ borderBottom: '1px solid #334155' }}>
                    <td style={{ padding: '1rem' }}><strong>{zone.name}</strong></td>
                    <td style={{ padding: '1rem' }}>
                      {Array.isArray(zone.states) 
                        ? zone.states.slice(0, 3).join(', ') + (zone.states.length > 3 ? '...' : '')
                        : typeof zone.states === 'string' ? zone.states.slice(0, 30) + '...' : 'N/A'}
                    </td>
                    <td style={{ padding: '1rem' }}>₹{zone.flat_rate}</td>
                    <td style={{ padding: '1rem' }}>₹{zone.free_shipping_threshold}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        backgroundColor: zone.is_active ? '#10b981' : '#6b7280'
                      }}>
                        {zone.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <button
                        onClick={() => handleEdit(zone)}
                        style={{
                          marginRight: '8px',
                          padding: '6px 12px',
                          backgroundColor: '#3b82f6',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(zone.id)}
                        style={{
                          padding: '6px 12px',
                          backgroundColor: '#ef4444',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {zones.length === 0 && <p style={{ padding: '2rem', textAlign: 'center' }}>No shipping zones found</p>}
          </div>
        )}
    </div>
  );
}
