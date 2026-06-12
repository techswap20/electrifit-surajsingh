import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';
import { exportToCSV } from '../../utils/exportToCSV';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'customer',
    capabilities: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('Fetching users from:', `${API_BASE_URL}/users.php`);
      const res = await fetch(`${API_BASE_URL}/users.php`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      console.log('Users response:', data);
      if (data.success && data.data) {
        console.log('Setting users:', data.data.length);
        setUsers(data.data);
      } else {
        setError(data.message || 'Failed to fetch users');
      }
    } catch (err) {
      console.error('❌ Error fetching users:', err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserDetails = async (id) => {
    const res = await fetch(`${API_BASE_URL}/users.php?id=${id}`);
    const data = await res.json();
    if (data.success) {
      // parse capabilities if returned as JSON string
      const u = data.data;
      try { u.capabilities = u.capabilities ? JSON.parse(u.capabilities) : []; } catch(e) { u.capabilities = u.capabilities || []; }
      setSelectedUser(u);
      setShowDetailsModal(true);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const res = await fetch(`${API_BASE_URL}/users.php`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(formData)
    });

    const data = await res.json();
    if (data.success) {
      fetchUsers();
      setShowAddModal(false);
      setFormData({name:'',email:'',password:'',phone:'',role:'customer', capabilities: []});
    } else {
      alert(data.message);
    }
    setIsSubmitting(false);
  };

  const updateUserRole = async (id, role) => {
    if (!confirm('Change role?')) return;
    await updateUser({ id, role });
  };

  const updateUser = async (payload) => {
    const res = await fetch(`${API_BASE_URL}/users.php`, {
      method: 'PUT',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (data.success) {
      fetchUsers();
      if (payload.id) fetchUserDetails(payload.id);
    } else {
      alert(data.message || 'Error updating user');
    }
  };

  const updateUserCapabilities = async (id, capabilities) => {
    if (!confirm('Save capabilities?')) return;
    await updateUser({ id, capabilities });
  };

  const deleteUser = async (id) => {
    if (!confirm('Delete user?')) return;

    const res = await fetch(`${API_BASE_URL}/users.php?id=${id}`, { method:'DELETE' });
    const data = await res.json();
    if (data.success) {
      fetchUsers();
      setShowDetailsModal(false);
    }
  };

  const getRoleBadgeColor = (role) => ({
    admin: '#ef4444',
    customer: '#3b82f6',
    vendor: '#10b981'
  }[role] || '#94a3b8');

  const filteredUsers = users.filter(u =>
    (u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     u.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     u.phone?.includes(searchTerm)) &&
    (roleFilter === 'All' || u.role === roleFilter)
  );

  const capabilitiesList = ['products','seo','pages','orders','users','settings'];

  return (
    <>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet"/>

      <style>{`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --border-glow: rgba(6, 182, 212, 0.2);
        }

        .user-container {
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

        .search-box {
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid var(--border-glow);
          color: #e2e8f0;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          margin-bottom: 1.5rem;
          transition: all 0.2s;
        }

        .search-box:focus {
          outline: none;
          border-color: var(--electric-cyan);
          background: rgba(15, 23, 42, 0.95);
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.1);
        }

        .search-box::placeholder {
          color: #64748b;
        }

        .user-table-card {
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

        .role-badge {
          display: inline-block;
          color: #fff;
          padding: 0.35rem 0.75rem;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.85rem;
        }

        .role-admin {
          background: rgba(239, 68, 68, 0.2);
          color: #fca5a5;
          border: 1px solid rgba(239, 68, 68, 0.4);
        }

        .role-customer {
          background: rgba(59, 130, 246, 0.2);
          color: #93c5fd;
          border: 1px solid rgba(59, 130, 246, 0.4);
        }

        .role-vendor {
          background: rgba(16, 185, 129, 0.2);
          color: #86efac;
          border: 1px solid rgba(16, 185, 129, 0.4);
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

        .form-control-custom {
          width: 100%;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.3);
          color: #e2e8f0;
          padding: 0.75rem;
          border-radius: 0.5rem;
          font-family: inherit;
          transition: all 0.2s;
        }

        .form-control-custom:focus {
          outline: none;
          border-color: var(--electric-cyan);
          background: rgba(15, 23, 42, 0.95);
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.1);
        }

        .form-control-custom::placeholder {
          color: #64748b;
        }

        textarea.form-control-custom {
          color: #e2e8f0 !important;
        }

        select.form-control-custom {
          color: #e2e8f0 !important;
        }

        select.form-control-custom option {
          background: rgba(30, 41, 59, 0.95);
          color: #e2e8f0;
        }

        .form-control-custom::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #e2e8f0 !important;
        }

        .form-control-custom::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #e2e8f0 !important;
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

        .error-alert {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #fca5a5;
          padding: 1rem;
          border-radius: 0.5rem;
          margin-bottom: 1rem;
        }

        .user-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .user-name {
          font-weight: 600;
          color: #e2e8f0;
        }

        .user-id {
          font-size: 0.85rem;
          color: #06b6d4;
          font-family: 'Courier New', monospace;
        }

        @media (max-width: 768px) {
          .user-container {
            padding: 1rem;
          }

          .table {
            font-size: 0.85rem;
          }

          .action-buttons {
            flex-wrap: wrap;
          }
        }
      `}</style>

      <div className="user-container">
        <div className="top-navbar">
          <div>
            <h1 className="page-title">👥 User Management</h1>
          </div>
          <button className="add-btn" onClick={() => setShowAddModal(true)}>
            ➕ Add New User
          </button>
        </div>

        {error && <div className="error-alert">⚠️ {error}</div>}

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <input
            className="search-box"
            type="text"
            placeholder="🔍 Search by name, email, or phone..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ flex: 1 }}
          />
          <button 
            className="add-btn"
            onClick={() => {
              if (filteredUsers.length === 0) {
                alert('No users to download');
                return;
              }
              exportToCSV(filteredUsers, 'users', ['id', 'name', 'email', 'phone', 'role', 'created_at']);
            }}
            style={{ background: '#10b981', border: 'none', whiteSpace: 'nowrap' }}
          >
            ⬇️ Download
          </button>
        </div>

        <div className="user-table-card">
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>ID</th>
                  <th style={{ width: '150px' }}>Name</th>
                  <th style={{ width: '200px' }}>Email</th>
                  <th style={{ width: '120px' }}>Phone</th>
                  <th style={{ width: '100px' }}>Role</th>
                  <th style={{ width: '120px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="loading-spinner">⏳ Loading users...</td>
                  </tr>
                ) : filteredUsers.length > 0 ? (
                  filteredUsers.map(u => (
                    <tr key={u.id}>
                      <td>
                        <span className="user-id">#{u.id}</span>
                      </td>
                      <td>
                        <div className="user-info">
                          <span className="user-name">{u.name}</span>
                        </div>
                      </td>
                      <td>{u.email}</td>
                      <td>{u.phone || '-'}</td>
                      <td>
                        <span className={`role-badge role-${u.role.toLowerCase()}`}>
                          {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="icon-btn"
                            onClick={() => fetchUserDetails(u.id)}
                            title="View Details"
                          >
                            👁️ View
                          </button>
                          <button
                            className="icon-btn danger"
                            onClick={() => deleteUser(u.id)}
                            title="Delete User"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showDetailsModal && selectedUser && (
          <div className="modal-overlay" onClick={() => setShowDetailsModal(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <h2 className="modal-title">👤 User Details</h2>

              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control-custom"
                  value={selectedUser.name}
                  readOnly
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control-custom"
                  value={selectedUser.email}
                  readOnly
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="text"
                  className="form-control-custom"
                  value={selectedUser.phone || '-'}
                  readOnly
                />
              </div>

              <div className="form-group">
                <label className="form-label">Role *</label>
                <select
                  className="form-control-custom"
                  value={selectedUser.role}
                  onChange={e => updateUserRole(selectedUser.id, e.target.value)}
                >
                  <option value="customer">Customer</option>
                  <option value="admin">Admin</option>
                  <option value="vendor">Vendor</option>
                </select>
              </div>

                <div className="form-group">
                  <label className="form-label">Capabilities</label>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {capabilitiesList.map(cap => (
                      <label key={cap} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        <input type="checkbox" checked={(formData.capabilities || []).includes(cap)} onChange={(e) => {
                          const copy = [...(formData.capabilities || [])];
                          if (e.target.checked) {
                            if (!copy.includes(cap)) copy.push(cap);
                          } else {
                            const idx = copy.indexOf(cap); if (idx !== -1) copy.splice(idx,1);
                          }
                          setFormData({...formData, capabilities: copy});
                        }} />
                        <span style={{ textTransform: 'capitalize' }}>{cap}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Capabilities</label>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {capabilitiesList.map(cap => (
                      <label key={cap} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        <input type="checkbox" checked={(selectedUser.capabilities || []).includes(cap)} onChange={(e) => {
                          const copy = [...(selectedUser.capabilities || [])];
                          if (e.target.checked) {
                            if (!copy.includes(cap)) copy.push(cap);
                          } else {
                            const idx = copy.indexOf(cap); if (idx !== -1) copy.splice(idx,1);
                          }
                          setSelectedUser({...selectedUser, capabilities: copy});
                        }} />
                        <span style={{ textTransform: 'capitalize' }}>{cap}</span>
                      </label>
                    ))}
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <button type="button" className="btn btn-primary" onClick={() => updateUserCapabilities(selectedUser.id, selectedUser.capabilities)}>Save Capabilities</button>
                  </div>
                </div>

              <div className="btn-group">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowDetailsModal(false)}
                >
                  ✖️ Close
                </button>
              </div>
            </div>
          </div>
        )}

        {showAddModal && (
          <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <h2 className="modal-title">➕ Add New User</h2>

              <form onSubmit={handleAddUser}>
                <div className="form-group">
                  <label className="form-label">Name *</label>
                  <input
                    type="text"
                    className="form-control-custom"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="Full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    className="form-control-custom"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    placeholder="user@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Password *</label>
                  <input
                    type="password"
                    className="form-control-custom"
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                    placeholder="••••••••"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    className="form-control-custom"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Role *</label>
                  <select
                    className="form-control-custom"
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value})}
                  >
                    <option value="customer">Customer</option>
                    <option value="admin">Admin</option>
                    <option value="vendor">Vendor</option>
                  </select>
                </div>

                <div className="btn-group">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? '⏳ Creating...' : '✅ Create User'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowAddModal(false)}
                    disabled={isSubmitting}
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
}
