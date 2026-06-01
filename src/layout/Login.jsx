import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Zap, Shield, Clock, LogIn } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const login = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert('⚠️ Please fill all fields!');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("userId", data.user.id);
        localStorage.setItem("userLoggedIn", "true");
        localStorage.setItem("userEmail", data.user.email);
        alert("✅ Login successful!");
        // Check user role and redirect accordingly
        if (data.user.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/');
        }
      } else {
        alert('❌ ' + data.message);
      }
    } catch (error) {
      alert('❌ Login failed!\n\nPlease make sure:\n1. PHP server is running (php -S localhost:8000)\n2. MySQL is running\n3. Database is set up\n\nError: ' + error.message);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .login-page {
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

        .login-page::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
          animation: float 20s infinite ease-in-out;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(30px, -30px) rotate(90deg); }
          50% { transform: translate(60px, 30px) rotate(180deg); }
          75% { transform: translate(30px, 60px) rotate(270deg); }
        }

        .login-container {
          width: 100%;
          max-width: 450px;
          position: relative;
          z-index: 1;
        }

        .login-card {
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

        .login-card::before {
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

        .login-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .login-icon-wrapper {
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

        .login-icon {
          color: white;
        }

        .login-title {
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

        .login-title::after {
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

        .login-subtitle {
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

        .forgot-password {
          text-align: right;
          margin-top: 0.5rem;
        }

        .forgot-password a {
          color: #0ba0cd;
          text-decoration: none;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .forgot-password a:hover {
          color: #1f3a87;
          text-decoration: underline;
        }

        .btn-login {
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
          margin-top: 1rem;
          box-shadow: 0 8px 20px rgba(31, 58, 135, 0.3);
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .btn-login:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(31, 58, 135, 0.4);
        }

        .btn-login:active:not(:disabled) {
          transform: translateY(0);
        }

        .btn-login:disabled {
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

        .register-link {
          text-align: center;
          margin-top: 1.5rem;
          color: #666;
          font-size: 0.95rem;
        }

        .register-link a {
          color: #0ba0cd;
          text-decoration: none;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .register-link a:hover {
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
          .login-card {
            padding: 2rem 1.5rem;
          }

          .login-title {
            font-size: 1.75rem;
          }

          .features {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="login-page">
        <div className="login-container">
          <div className="login-card">
            <div className="login-header">
              <div className="login-icon-wrapper">
                <Zap size={48} className="login-icon" strokeWidth={2} />
              </div>
              <h1 className="login-title">Welcome Back</h1>
              <p className="login-subtitle">Login to continue shopping at Elecrifit!</p>
            </div>

            <form onSubmit={login}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-wrapper">
                  <Mail size={20} className="input-icon" />
                  <input
                    type="email"
                    className="form-input"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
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
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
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
                <div className="forgot-password">
                  <a onClick={() => navigate('/forgot-password')}>Forgot Password?</a>
                </div>
              </div>

              <button
                type="submit"
                className="btn-login"
                disabled={loading}
              >
                {loading ? (
                  <>⏳ Logging in...</>
                ) : (
                  <>
                    <LogIn size={20} />
                    Login
                  </>
                )}
              </button>
            </form>

            <div className="divider">
              <span>OR</span>
            </div>

            <div className="register-link">
              Don't have an account?{' '}
              <a onClick={() => navigate('/register')}>Register here</a>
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