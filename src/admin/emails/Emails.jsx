import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config/api';

export default function EmailTemplates() {
  const [templates, setTemplates] = useState([
    {
      id: 'order_confirmation',
      name: 'Order Confirmation',
      description: 'Sent when order is placed',
      icon: '✅',
      adminEmail: 'admin@electrifit.com',
      subject: 'Order Confirmation - {order_id}',
      body: `Hello {customer_name},

Thank you for your order!

Order Details:
- Order ID: {order_id}
- Order Total: {order_total}
- Order Date: {order_date}

Your order has been received and will be processed shortly.

Best regards,
Electrifit Team`
    },
    {
      id: 'order_shipped',
      name: 'Order Shipped',
      description: 'Sent when order is shipped',
      icon: '🚚',
      adminEmail: 'shipping@electrifit.com',
      subject: 'Your Order Has Shipped - {order_id}',
      body: `Hello {customer_name},

Great news! Your order has been shipped!

Tracking Details:
- Order ID: {order_id}
- Tracking Link: {tracking_link}
- Expected Delivery: {delivery_date}

Track your package using the link above.

Best regards,
Electrifit Team`
    },
    {
      id: 'order_delivered',
      name: 'Order Delivered',
      description: 'Sent when order is delivered',
      icon: '📦',
      adminEmail: 'support@electrifit.com',
      subject: 'Your Order Has Been Delivered - {order_id}',
      body: `Hello {customer_name},

Your order has been successfully delivered!

Order ID: {order_id}

Thank you for shopping with us. If you have any questions, please contact our support team.

Best regards,
Electrifit Team`
    },
    {
      id: 'invoice',
      name: 'Invoice',
      description: 'Invoice with order details',
      icon: '🧾',
      adminEmail: 'billing@electrifit.com',
      subject: 'Invoice for Order {order_id}',
      body: `Hello {customer_name},

Here is your invoice for order {order_id}.

Order Details:
{order_details}

Thank you for your business!

Best regards,
Electrifit Team`
    }
  ]);

  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  const handleEdit = (template) => {
    setEditingTemplate({ ...template });
    setShowEditModal(true);
  };

  const handleSave = () => {
    if (editingTemplate) {
      setTemplates(templates.map(t => t.id === editingTemplate.id ? editingTemplate : t));
      setShowEditModal(false);
      setEditingTemplate(null);
      alert('Email template updated successfully!');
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

        .email-container {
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
        }

        .page-title {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: bold;
          font-size: 2rem;
          margin: 0;
        }

        .templates-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .template-card {
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1.5rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .template-card:hover {
          background: rgba(30, 41, 59, 0.95);
          border-color: var(--electric-cyan);
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(6, 182, 212, 0.2);
        }

        .template-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .template-name {
          font-size: 1.2rem;
          font-weight: 600;
          color: #e2e8f0;
          margin-bottom: 0.5rem;
        }

        .template-description {
          color: #94a3b8;
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .edit-btn {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          border: none;
          color: white;
          padding: 0.6rem 1.2rem;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          width: 100%;
        }

        .edit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(6, 182, 212, 0.3);
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.9);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          padding: 2rem;
        }

        .modal-content {
          background: rgba(30, 41, 59, 0.95);
          border: 1px solid var(--border-glow);
          padding: 2rem;
          border-radius: 1rem;
          max-width: 900px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }

        .modal-title {
          color: #e2e8f0;
          font-size: 1.8rem;
          font-weight: 600;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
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

        .form-control::placeholder {
          color: #64748b;
        }

        .form-control::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #e2e8f0 !important;
        }

        .form-control::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #e2e8f0 !important;
        }

        .form-control textarea {
          resize: vertical;
          min-height: 200px;
          font-family: 'Courier New', monospace;
          font-size: 0.9rem;
          color: #e2e8f0 !important;
        }

        .variables-hint {
          background: rgba(6, 182, 212, 0.1);
          border: 1px solid rgba(6, 182, 212, 0.3);
          border-radius: 0.5rem;
          padding: 1rem;
          margin-top: 0.5rem;
          font-size: 0.85rem;
          color: #94a3b8;
        }

        .variables-hint strong {
          color: #06b6d4;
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

        .close-btn {
          background: none;
          border: none;
          color: #94a3b8;
          font-size: 1.5rem;
          cursor: pointer;
          float: right;
          transition: all 0.3s;
        }

        .close-btn:hover {
          color: #ef4444;
          transform: rotate(90deg);
        }

        .info-box {
          background: rgba(6, 182, 212, 0.1);
          border: 1px solid rgba(6, 182, 212, 0.3);
          border-radius: 0.5rem;
          padding: 1rem;
          margin-bottom: 2rem;
        }

        .info-box p {
          color: #94a3b8;
          margin: 0;
        }

        .info-box strong {
          color: #06b6d4;
        }
      `}</style>

      <div className="email-container">
        <div className="top-navbar">
          <h1 className="page-title">📧 Email Templates Management</h1>
        </div>

        <div className="info-box">
          <p><strong>📝 Note:</strong> Edit email templates for different notification types. Use variables like {'{customer_name}'}, {'{order_id}'}, {'{order_total}'} in your templates.</p>
        </div>

        <div className="templates-grid">
          {templates.map((template) => (
            <div key={template.id} className="template-card">
              <div className="template-icon">{template.icon}</div>
              <div className="template-name">{template.name}</div>
              <div className="template-description">{template.description}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>
                <strong style={{ color: '#06b6d4' }}>Admin Email:</strong><br />
                {template.adminEmail}
              </div>
              <button className="edit-btn" onClick={() => handleEdit(template)}>
                ✏️ Edit Template
              </button>
            </div>
          ))}
        </div>
      </div>

      {showEditModal && editingTemplate && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowEditModal(false)}>✕</button>
            
            <div className="modal-title">
              <span>{editingTemplate.icon}</span>
              <span>Edit {editingTemplate.name} Template</span>
            </div>

            <div className="form-group">
              <label className="form-label">Admin Email Address</label>
              <input
                type="email"
                className="form-control"
                value={editingTemplate.adminEmail}
                onChange={(e) => setEditingTemplate({...editingTemplate, adminEmail: e.target.value})}
                placeholder="admin@example.com"
              />
              <div className="variables-hint">
                <strong>💡 Tip:</strong> This email will be used as the sender address for this template type.
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Subject Line</label>
              <input
                type="text"
                className="form-control"
                value={editingTemplate.subject}
                onChange={(e) => setEditingTemplate({...editingTemplate, subject: e.target.value})}
                placeholder="Email subject..."
              />
              <div className="variables-hint">
                <strong>Available Variables:</strong> {'{customer_name}'}, {'{order_id}'}, {'{order_total}'}, {'{order_date}'}, {'{tracking_link}'}, {'{delivery_date}'}, {'{order_details}'}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Body</label>
              <textarea
                className="form-control"
                value={editingTemplate.body}
                onChange={(e) => setEditingTemplate({...editingTemplate, body: e.target.value})}
                placeholder="Email body text..."
              />
              <div className="variables-hint">
                <strong>Available Variables:</strong> {'{customer_name}'}, {'{order_id}'}, {'{order_total}'}, {'{order_date}'}, {'{tracking_link}'}, {'{delivery_date}'}, {'{order_details}'}
              </div>
            </div>

            <div className="btn-group">
              <button className="btn btn-primary" onClick={handleSave}>
                💾 Save Template
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setShowEditModal(false)}
              >
                ✖️ Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
