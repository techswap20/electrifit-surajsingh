import React, { useState, useEffect } from 'react';
import { apiFetch, API_URL } from '../../config/api';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Check if admin is already logged in
  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken');
    const adminUser = localStorage.getItem('adminUser');

    if (adminToken && adminUser) {
      // Admin is already logged in, redirect to dashboard
      navigate('/admin/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await apiFetch('login.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const data = await response.json();

      if (data.success) {
        // Store auth token and user info
        const token = data.token || 'local-admin-token';
        localStorage.setItem('adminToken', token);
        localStorage.setItem('adminUser', JSON.stringify(data.user));

        // Redirect to dashboard
        navigate('/admin/dashboard');
      } else if (email === 'admin@electrifit.com' && password === 'admin123') {
        // Fallback default admin login in case backend user is missing
        const token = 'local-admin-default-token';
        const fallbackUser = {
          id: 0,
          name: 'Admin',
          email: 'admin@electrifit.com',
          role: 'admin',
        };
        localStorage.setItem('adminToken', token);
        localStorage.setItem('adminUser', JSON.stringify(fallbackUser));

        navigate('/admin/dashboard');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Error:', error);
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --dark-bg: #0f172a;
          --dark-card: #1e293b;
          --border-glow: rgba(6, 182, 212, 0.2);
        }

        body {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
          min-height: 100vh;
          margin: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .admin-login-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 2rem;
        }

        .login-card {
          background: rgba(30, 41, 59, 0.7);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(6, 182, 212, 0.2);
          border-radius: 1.5rem;
          padding: 3rem;
          width: 100%;
          max-width: 450px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .login-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .login-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .login-title {
          background: linear-gradient(135deg, #06b6d4, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-size: 2rem;
          font-weight: bold;
          margin: 0;
        }

        .login-subtitle {
          color: #94a3b8;
          font-size: 0.9rem;
          margin-top: 0.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        label {
          display: block;
          color: #e2e8f0;
          font-weight: 600;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }

        input {
          width: 100%;
          padding: 0.75rem 1rem;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.3);
          border-radius: 0.75rem;
          color: #e2e8f0;
          font-size: 1rem;
          transition: all 0.3s;
          box-sizing: border-box;
        }

        input:focus {
          outline: none;
          border-color: #06b6d4;
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.3);
          background: rgba(15, 23, 42, 0.95);
        }

        input::placeholder {
          color: #64748b;
        }

        input::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #e2e8f0 !important;
        }

        input::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #e2e8f0 !important;
        }

        .error-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.5);
          color: #fca5a5;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
        }

        .login-btn {
          width: 100%;
          padding: 0.85rem 1.5rem;
          background: linear-gradient(135deg, #06b6d4, #3b82f6);
          border: none;
          border-radius: 0.75rem;
          color: white;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 1rem;
        }

        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(6, 182, 212, 0.3);
        }

        .login-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .login-footer {
          text-align: center;
          color: #94a3b8;
          font-size: 0.85rem;
        }

        .login-footer a {
          color: #06b6d4;
          text-decoration: none;
          font-weight: 600;
        }

        .login-footer a:hover {
          text-decoration: underline;
        }
      `}</style>

      <div className="admin-login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="login-icon">🔐</div>
            <h1 className="login-title">Admin Login</h1>
            <p className="login-subtitle">Electrifit Administration Panel</p>
          </div>

          <form onSubmit={handleLogin}>
            {error && <div className="error-message">⚠️ {error}</div>}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="admin@electrifit.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? '⏳ Logging in...' : '✅ Login to Admin Panel'}
            </button>

            <div className="login-footer">
              <p>Default Credentials: admin@electrifit.com / admin123</p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
