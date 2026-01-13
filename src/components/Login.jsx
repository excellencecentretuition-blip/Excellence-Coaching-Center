import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

const REMEMBER_ME_KEY = 'lms_remember_email';
const REMEMBER_ME_ENABLED_KEY = 'lms_remember_me_enabled';

function Login({ onSignupClick }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { login, resetPassword } = useAuth();

  // Load saved email on component mount
  useEffect(() => {
    const savedEmail = localStorage.getItem(REMEMBER_ME_KEY);
    const rememberEnabled = localStorage.getItem(REMEMBER_ME_ENABLED_KEY) === 'true';
    
    if (savedEmail && rememberEnabled) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      const result = await login(email, password);
      if (result.success) {
        // Save email if "Remember Me" is checked
        if (rememberMe) {
          localStorage.setItem(REMEMBER_ME_KEY, email);
          localStorage.setItem(REMEMBER_ME_ENABLED_KEY, 'true');
        } else {
          // Clear saved email if "Remember Me" is unchecked
          localStorage.removeItem(REMEMBER_ME_KEY);
          localStorage.removeItem(REMEMBER_ME_ENABLED_KEY);
        }
        
        setSuccess('Login successful! Redirecting...');
      } else {
        setError(result.error || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError('Please enter your email address first.');
      return;
    }

    setError('');
    setSuccess('');
    const result = await resetPassword(email);
    
    if (result.success) {
      setSuccess('Password reset email sent! Check your inbox.');
    } else {
      setError(result.error || 'Failed to send reset email.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <div style={{ marginBottom: '20px' }}>
            <h1 style={{ 
              margin: '0 0 6px 0', 
              fontSize: '2.2rem', 
              fontWeight: 700,
              letterSpacing: '-0.5px',
              color: '#2d3748',
              lineHeight: '1.2',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Excellence Tuition LMS
            </h1>
            <p style={{ 
              margin: 0, 
              fontSize: '0.95rem', 
              color: '#718096',
              fontWeight: 400,
              letterSpacing: '0.5px',
              fontStyle: 'italic'
            }}>
              By Adeel Kapasi
            </p>
          </div>
          <p style={{ 
            marginTop: '25px', 
            fontSize: '1.1rem', 
            color: '#4a5568',
            fontWeight: 500
          }}>
            Welcome Back
          </p>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form id="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="your.email@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>

          <div className="remember-me-group">
            <label className="remember-me-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="remember-me-checkbox"
              />
              <span>Remember me</span>
            </label>
          </div>

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="auth-footer">
          <p style={{ color: '#4a5568', fontWeight: 500, marginBottom: '8px' }}>
            Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); if (onSignupClick) onSignupClick(); }}>Sign up</a>
          </p>
          <p><a href="#" onClick={(e) => { e.preventDefault(); handleForgotPassword(); }}>Forgot Password?</a></p>
        </div>
      </div>
    </div>
  );
}

export default Login;
