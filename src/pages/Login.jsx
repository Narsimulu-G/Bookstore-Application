import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, User, ShieldAlert } from 'lucide-react';

const Login = () => {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Find redirect destination (default to home)
  const fromPath = location.state?.from?.pathname || '/';

  const [isLoginView, setIsLoginView] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = 'Invalid email address format';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLoginView) {
      if (!formData.username.trim()) {
        newErrors.username = 'Username is required';
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      if (isLoginView) {
        login(formData.email, formData.password);
      } else {
        register(formData.username, formData.email, formData.password);
      }
      // Redirect back to original route
      navigate(fromPath, { replace: true });
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: 'var(--spacing-xl) auto', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      <div className="glass-card" style={{ padding: 'var(--spacing-lg)' }}>
        {/* Header Toggle */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', marginBottom: 'var(--spacing-md)', paddingBottom: 'var(--spacing-xs)' }}>
          <button
            onClick={() => { setIsLoginView(true); setErrors({}); }}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              color: isLoginView ? 'var(--primary)' : 'var(--text-muted)',
              fontWeight: isLoginView ? '700' : '500',
              fontFamily: 'var(--font-primary)',
              fontSize: '1.1rem',
              cursor: 'pointer',
              padding: '0.5rem 0',
              borderBottom: isLoginView ? '2px solid var(--primary)' : 'none',
              marginBottom: '-11px',
              transition: 'all var(--transition-fast)'
            }}
          >
            Sign In
          </button>
          <button
            onClick={() => { setIsLoginView(false); setErrors({}); }}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              color: !isLoginView ? 'var(--primary)' : 'var(--text-muted)',
              fontWeight: !isLoginView ? '700' : '500',
              fontFamily: 'var(--font-primary)',
              fontSize: '1.1rem',
              cursor: 'pointer',
              padding: '0.5rem 0',
              borderBottom: !isLoginView ? '2px solid var(--primary)' : 'none',
              marginBottom: '-11px',
              transition: 'all var(--transition-fast)'
            }}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {/* Username (Sign Up Only) */}
          {!isLoginView && (
            <div className="form-group">
              <label className="form-label">Username</label>
              <div style={{ position: 'relative' }}>
                <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  name="username"
                  placeholder="johndoe"
                  className="input-field"
                  value={formData.username}
                  onChange={handleInputChange}
                  style={{ paddingLeft: '38px', width: '100%' }}
                />
              </div>
              {errors.username && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.username}</span>}
            </div>
          )}

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                className="input-field"
                value={formData.email}
                onChange={handleInputChange}
                style={{ paddingLeft: '38px', width: '100%' }}
              />
            </div>
            {errors.email && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.email}</span>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                className="input-field"
                value={formData.password}
                onChange={handleInputChange}
                style={{ paddingLeft: '38px', width: '100%' }}
              />
            </div>
            {errors.password && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.password}</span>}
          </div>

          {/* Confirm Password (Sign Up Only) */}
          {!isLoginView && (
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  className="input-field"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  style={{ paddingLeft: '38px', width: '100%' }}
                />
              </div>
              {errors.confirmPassword && <span style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{errors.confirmPassword}</span>}
            </div>
          )}

          {/* Note Info */}
          {isLoginView && (
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
              💡 Hint: You can use any mock email & password to sign in (e.g. <b>john@example.com</b> / <b>123456</b>).
            </p>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.8rem', marginTop: 'var(--spacing-xs)' }}>
            {isLoginView ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
