import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import './Login.css';

function ResetPassword() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isValidToken, setIsValidToken] = useState(false);

  useEffect(() => {
    // Check if we have a valid password reset token in the URL
    checkResetToken();

    // Listen for auth state changes (Supabase processes hash tokens asynchronously)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' || (event === 'SIGNED_IN' && session)) {
        // Check if this is a password recovery session
        const hashParams = new URLSearchParams(window.location.hash.substring(1));
        const type = hashParams.get('type');
        if (type === 'recovery' || window.location.hash.includes('type=recovery')) {
          setIsValidToken(true);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkResetToken = async () => {
    try {
      // Check URL hash for password reset tokens (Supabase puts them in the hash)
      const hashParams = new URLSearchParams(window.location.hash.substring(1));
      const accessToken = hashParams.get('access_token');
      const type = hashParams.get('type');
      
      if (accessToken && type === 'recovery') {
        // Supabase will automatically create a session when the user clicks the reset link
        // We need to wait a moment for Supabase to process the hash
        setTimeout(async () => {
          const { data: { session } } = await supabase.auth.getSession();
          if (session) {
            setIsValidToken(true);
          } else {
            setError('Invalid or expired reset link. Please request a new password reset.');
          }
        }, 500);
      } else {
        // Check if we have a session (might be from previous reset attempt)
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          // User might have been auto-logged in, but we still want them to reset password
          setIsValidToken(true);
        } else {
          setError('Invalid or expired reset link. Please request a new password reset.');
        }
      }
    } catch (err) {
      console.error('Error checking reset token:', err);
      setError('Unable to verify reset link. Please try again.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate passwords match
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    // Validate password length
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setIsLoading(true);

    try {
      // First ensure we have a session (Supabase requires session to update password)
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        throw new Error('No active session. Please use the password reset link from your email.');
      }

      // Update password using Supabase (this requires an active session)
      const { data, error } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (error) throw error;

      setSuccess('Password updated successfully! Redirecting to login...');
      
      // Clear the URL hash to remove tokens
      window.history.replaceState(null, '', '/');
      
      // Sign out the user after password update
      await supabase.auth.signOut();
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        window.location.href = '/';
      }, 2000);
      
    } catch (err) {
      console.error('Password update error:', err);
      setError(err.message || 'Failed to update password. Please try again.');
      setIsLoading(false);
    }
  };

  if (!isValidToken && !error) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <div className="loading">Verifying reset link...</div>
        </div>
      </div>
    );
  }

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
            Reset Password
          </p>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="new-password">New Password</label>
            <input
              type="password"
              id="new-password"
              name="new-password"
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              placeholder="Enter new password (min. 6 characters)"
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirm-password">Confirm New Password</label>
            <input
              type="password"
              id="confirm-password"
              name="confirm-password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Re-enter new password"
            />
          </div>

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>

        <div className="auth-footer">
          <p><a href="/" onClick={(e) => { e.preventDefault(); window.location.href = '/'; }}>Back to Login</a></p>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
