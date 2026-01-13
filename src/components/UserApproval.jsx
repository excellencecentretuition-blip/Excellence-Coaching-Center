import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import './UserApproval.css';

function UserApproval() {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadPendingUsers();
    const interval = setInterval(loadPendingUsers, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const loadPendingUsers = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('approval_status', 'pending')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setPendingUsers(data || []);
    } catch (err) {
      setError(err.message || 'Failed to load pending users');
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (userId, action) => {
    setError('');
    setSuccess('');
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { error: updateError } = await supabase
        .from('user_profiles')
        .update({
          approval_status: action, // 'approved' or 'rejected'
          approved_by: user.id,
          approved_at: new Date().toISOString(),
        })
        .eq('id', userId);

      if (updateError) throw updateError;

      setSuccess(`User ${action === 'approved' ? 'approved' : 'rejected'} successfully!`);
      loadPendingUsers();
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || `Failed to ${action} user`);
    }
  };

  if (loading) {
    return <div className="loading">Loading pending users...</div>;
  }

  return (
    <div className="user-approval">
      <div className="approval-header">
        <h2>User Approval</h2>
        <button className="btn btn-secondary" onClick={loadPendingUsers}>
          Refresh
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {pendingUsers.length === 0 ? (
        <div className="empty-state">
          <p>No pending user approvals.</p>
        </div>
      ) : (
        <div className="pending-users-list">
          {pendingUsers.map(user => (
            <div key={user.id} className="user-card">
              <div className="user-info">
                <div className="user-name">{user.full_name || 'No name'}</div>
                <div className="user-email">{user.email}</div>
                <div className="user-role">
                  <span className={`role-badge role-${user.role}`}>
                    {user.role || 'N/A'}
                  </span>
                </div>
                <div className="user-meta">
                  <span>Signed up: {new Date(user.created_at).toLocaleString()}</span>
                </div>
              </div>
              <div className="user-actions">
                <button
                  className="btn btn-success"
                  onClick={() => handleApproval(user.id, 'approved')}
                >
                  ✓ Approve
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    if (window.confirm('Are you sure you want to reject this user?')) {
                      handleApproval(user.id, 'rejected');
                    }
                  }}
                >
                  ✗ Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserApproval;

