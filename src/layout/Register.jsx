import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, Phone, Lock, Eye, EyeOff, Zap, Shield, Clock } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.phone) {
      alert('⚠️ Please fill all fields!');
      return;
    }

    if (form.password.length < 6) {
      alert('⚠️ Password must be at least 6 characters!');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/register.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (data.success) {
        alert('✅ ' + data.message + '\n\nRedirecting to login...');
        setForm({ name: '', email: '', password: '', phone: '' });
        setTimeout(() => navigate('/login'), 1500);
      } else {
        alert('❌ ' + data.message);
      }
    } catch (error) {
      alert('❌ Registration failed!\n\nPlease make sure:\n1. PHP server is running (php -S localhost:8000)\n2. MySQL is running\n3. Database is set up\n\nError: ' + error.message);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .register-page {
          min-height: 100vh;
        //   background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 3rem 1rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          position: relative;
          overflow: hidden;
        }

        .register-page::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -50%;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
          animation: float 20s infinite ease-in-out;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(-30px, -30px) rotate(90deg); }
          50% { transform: translate(-60px, 30px) rotate(180deg); }
          75% { transform: translate(-30px, 60px) rotate(270deg); }
        }

        .register-container {
          width: 100%;
          max-width: 480px;
          position: relative;
          z-index: 1;
        }

        .register-card {
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          border-radius: 24px;
          padding: 3rem 2.5rem;
          box-shadow:
            0 20px 60px rgba(0, 0, 0, 0.3),
            0 0 0 1px rgba(255, 255, 255, 0.1) inset;
          border: 2px solid rgba(255, 255, 255, 0.2);
          position: relative;
        }

        .register-card::before {
          content: '';
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
        //   background: linear-gradient(135deg, #1f3a87, #0ba0cd, #1f3a87);
          border-radius: 24px;
          z-index: -1;
          opacity: 0.5;
          filter: blur(10px);
        }

        .register-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .register-icon-wrapper {
          width: 90px;
          height: 90px;
          margin: 0 auto 1.5rem;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 24px rgba(31, 58, 135, 0.3);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .register-icon {
          color: white;
        }

        .register-title {
          font-size: 2.2rem;
          font-weight: 700;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0 0 0.5rem;
          position: relative;
          padding-bottom: 12px;
        }

        .register-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 4px;
          background: linear-gradient(90deg, #1f3a87, #0ba0cd);
          border-radius: 2px;
        }

        .register-subtitle {
          color: #666;
          font-size: 0.95rem;
          margin: 1rem 0 0;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: block;
          font-weight: 600;
          color: #1f3a87;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          letter-spacing: 0.3px;
        }

        .input-wrapper {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #0ba0cd;
          z-index: 1;
        }

        .form-input {
          width: 100%;
          padding: 0.95rem 1rem 0.95rem 3rem;
          border: 2px solid #e0f0f7;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s ease;
          box-sizing: border-box;
          background: white;
        }

        .form-input:focus {
          outline: none;
          border-color: #0ba0cd;
          box-shadow: 0 0 0 4px rgba(11, 160, 205, 0.1);
          transform: translateY(-1px);
        }

        .form-input:hover {
          border-color: #0ba0cd;
        }

        .password-toggle {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: #666;
          padding: 0.5rem;
          transition: all 0.3s ease;
        }

        .password-toggle:hover {
          color: #0ba0cd;
          transform: translateY(-50%) scale(1.1);
        }

        .btn-register {
          width: 100%;
          padding: 1.1rem;
          background: linear-gradient(90deg, #1f3a87, #0ba0cd);
          border: none;
          border-radius: 12px;
          color: white;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 0.5rem;
          box-shadow: 0 8px 20px rgba(31, 58, 135, 0.3);
          letter-spacing: 0.5px;
        }

        .btn-register:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(31, 58, 135, 0.4);
        }

        .btn-register:active:not(:disabled) {
          transform: translateY(0);
        }

        .btn-register:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .divider {
          text-align: center;
          margin: 2rem 0;
          position: relative;
        }

        .divider::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, #e0f0f7, transparent);
        }

        .divider span {
          background: rgba(255, 255, 255, 0.98);
          padding: 0 1rem;
          color: #666;
          font-size: 0.85rem;
          position: relative;
          font-weight: 500;
        }

        .login-link {
          text-align: center;
          margin-top: 1.5rem;
          color: #666;
          font-size: 0.95rem;
        }

        .login-link a {
          color: #0ba0cd;
          text-decoration: none;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .login-link a:hover {
          color: #1f3a87;
          text-decoration: underline;
        }

        .features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 2px solid #e0f0f7;
        }

        .feature-item {
          text-align: center;
          font-size: 0.8rem;
          color: #666;
          transition: all 0.3s ease;
          padding: 0.5rem;
          border-radius: 8px;
        }

        .feature-item:hover {
          background: #e0f0f7;
          transform: translateY(-2px);
        }

        .feature-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 0.5rem;
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          border-radius: 50%;
          color: white;
          box-shadow: 0 4px 12px rgba(31, 58, 135, 0.2);
        }

        .feature-text {
          font-weight: 600;
          color: #1f3a87;
        }

        @media (max-width: 576px) {
          .register-card {
            padding: 2rem 1.5rem;
          }

          .register-title {
            font-size: 1.75rem;
          }

          .features {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="register-page">
        <div className="register-container">
          <div className="register-card">
            <div className="register-header">
              <div className="register-icon-wrapper">
                <Zap size={48} className="register-icon" strokeWidth={2} />
              </div>
              <h1 className="register-title">Create Account</h1>
              <p className="register-subtitle">Join Elecrifit and start shopping premium electronics!</p>
            </div>

            <form onSubmit={submit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div className="input-wrapper">
                  <User size={20} className="input-icon" />
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-wrapper">
                  <Mail size={20} className="input-icon" />
                  <input
                    type="email"
                    className="form-input"
                    placeholder="your.email@example.com"
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <div className="input-wrapper">
                  <Phone size={20} className="input-icon" />
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={e => setForm({...form, phone: e.target.value})}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-wrapper">
                  <Lock size={20} className="input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-input"
                    placeholder="Create a strong password"
                    value={form.password}
                    onChange={e => setForm({...form, password: e.target.value})}
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn-register"
                disabled={loading}
              >
                {loading ? '⏳ Creating Account...' : '🚀 Create Account'}
              </button>
            </form>

            <div className="divider">
              <span>OR</span>
            </div>

            <div className="login-link">
              Already have an account?{' '}
              <a onClick={() => navigate('/login')}>Login here</a>
            </div>

            {/* <div className="features">
              <div className="feature-item">
                <div className="feature-icon">
                  <Shield size={24} />
                </div>
                <div className="feature-text">Secure</div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <Zap size={24} />
                </div>
                <div className="feature-text">Fast</div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <Clock size={24} />
                </div>
                <div className="feature-text">Easy</div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}