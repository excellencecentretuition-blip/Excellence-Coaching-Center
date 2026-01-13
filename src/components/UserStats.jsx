import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import './UserStats.css';

function UserStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    setError('');
    
    try {
      // Get stats from user_profiles
      const { data: profiles, error: profilesError } = await supabase
        .from('user_profiles')
        .select('role, approval_status');

      if (profilesError) throw profilesError;

      // Calculate stats
      const totalProfiles = profiles?.length || 0;
      const students = profiles?.filter(p => p.role === 'student').length || 0;
      const teachers = profiles?.filter(p => p.role === 'teacher').length || 0;
      const admins = profiles?.filter(p => p.role === 'admin').length || 0;
      
      const pendingStudents = profiles?.filter(
        p => p.role === 'student' && p.approval_status === 'pending'
      ).length || 0;
      
      const approvedStudents = profiles?.filter(
        p => p.role === 'student' && p.approval_status === 'approved'
      ).length || 0;

      // Try to get auth users count (this might require admin access)
      let totalAuthUsers = totalProfiles;
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          // We can't directly count auth.users from client, so we'll use profiles count
          // Admin would need to check SQL for exact auth count
        }
      } catch (err) {
        console.warn('Could not get auth users count:', err);
      }

      setStats({
        totalProfiles,
        totalAuthUsers,
        students,
        teachers,
        admins,
        pendingStudents,
        approvedStudents,
      });
    } catch (err) {
      setError(err.message || 'Failed to load user stats');
      console.error('Error loading stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading user statistics...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (!stats) {
    return <div>No statistics available</div>;
  }

  return (
    <div className="user-stats">
      <div className="stats-header">
        <h2>📊 User Statistics</h2>
        <button className="btn-refresh" onClick={loadStats}>
          🔄 Refresh
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-label">Total User Profiles</div>
          <div className="stat-value">{stats.totalProfiles}</div>
          <div className="stat-note">Users in user_profiles table</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Students</div>
          <div className="stat-value">{stats.students}</div>
          <div className="stat-breakdown">
            <span className="approved">{stats.approvedStudents} approved</span>
            <span className="pending">{stats.pendingStudents} pending</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Teachers</div>
          <div className="stat-value">{stats.teachers}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Admins</div>
          <div className="stat-value">{stats.admins}</div>
        </div>
      </div>

      <div className="stats-details">
        <h3>Breakdown by Role</h3>
        <div className="role-breakdown">
          <div className="role-item">
            <span className="role-label">Students:</span>
            <span className="role-count">{stats.students}</span>
            {stats.pendingStudents > 0 && (
              <span className="pending-badge">{stats.pendingStudents} need approval</span>
            )}
          </div>
          <div className="role-item">
            <span className="role-label">Teachers:</span>
            <span className="role-count">{stats.teachers}</span>
          </div>
          <div className="role-item">
            <span className="role-label">Admins:</span>
            <span className="role-count">{stats.admins}</span>
          </div>
        </div>
      </div>

      <div className="stats-note">
        <p>💡 <strong>Note:</strong> To see exact count of auth.users (including users without profiles), check Supabase Dashboard → Authentication → Users, or run the SQL queries in <code>CHECK_TOTAL_USERS.sql</code></p>
      </div>
    </div>
  );
}

export default UserStats;

