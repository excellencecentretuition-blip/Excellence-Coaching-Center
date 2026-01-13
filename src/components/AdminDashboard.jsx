import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import UserManagement from './UserManagement';
import UserApproval from './UserApproval';
import UserStats from './UserStats';
import Analytics from './Analytics';
import ClassManagement from './ClassManagement';
import ClassAnalytics from './ClassAnalytics';
import SystemHealth from './SystemHealth';
import './AdminDashboard.css';

function AdminDashboard({ onBackToSubjects = null }) {
  const [activeTab, setActiveTab] = useState('overall'); // 'overall' or 'classes'
  const [currentUserId, setCurrentUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [collapsedSections, setCollapsedSections] = useState({
    stats: true,
    systemHealth: true,
    analytics: true,
    userManagement: true,
    userStats: false, // Open by default to show user count
    userApproval: true,
    recentActivity: true
  });
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAttempts: 0,
    totalStudents: 0,
    totalTeachers: 0,
    totalAdmins: 0,
    avgScore: 0
  });
  const [users, setUsers] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [allAttempts, setAllAttempts] = useState([]); // Store all attempts for analytics
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);

  useEffect(() => {
    loadAdminData();
    checkSuperAdminStatus();
    getCurrentUserId();
    const interval = setInterval(loadAdminData, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const getCurrentUserId = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setCurrentUserId(user.id);
      }
    } catch (error) {
      console.error('Error getting current user ID:', error);
    }
  };

  const checkSuperAdminStatus = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('is_super_admin')
          .eq('id', user.id)
          .single();
        
        if (profile) {
          setIsSuperAdmin(profile.is_super_admin === true);
        }
      }
    } catch (error) {
      console.error('Error checking Super Admin status:', error);
    }
  };

  const loadAdminData = async () => {
    try {
      // Load all users (excluding disabled users from active lists, but showing in management)
      const { data: profiles, error: profilesError } = await supabase
        .from('user_profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (profilesError) {
        console.error('Error loading profiles:', profilesError);
      }

      if (profiles) {
        const students = profiles.filter(p => p.role === 'student');
        const teachers = profiles.filter(p => p.role === 'teacher');
        const admins = profiles.filter(p => p.role === 'admin');

        setStats(prev => ({
          ...prev,
          totalUsers: profiles.length,
          totalStudents: students.length,
          totalTeachers: teachers.length,
          totalAdmins: admins.length
        }));

        setUsers(profiles);
      }

      // Load all attempts for statistics
      // Query ALL attempts (no user filter for admin)
      const { data: attempts, error: attemptsError } = await supabase
        .from('student_attempts')
        .select('*')
        .order('submitted_at', { ascending: false })
        .limit(2000); // Increased limit for comprehensive analytics
      
      // Store all attempts for analytics
      if (attempts) {
        setAllAttempts(attempts);
      }

      if (attemptsError) {
        console.error('❌ Error loading attempts in AdminDashboard:', attemptsError);
        console.error('Attempts error details:', {
          message: attemptsError.message,
          details: attemptsError.details,
          hint: attemptsError.hint,
          code: attemptsError.code
        });
      }

      console.log('📊 Admin Dashboard - Attempts Data:', {
        attemptsFound: attempts?.length || 0,
        sample: attempts?.slice(0, 3),
        error: attemptsError,
        hasError: !!attemptsError,
        hasAttempts: !!attempts && attempts.length > 0
      });

      if (attempts && attempts.length > 0) {
        const totalAttempts = attempts.length;
        const sumPercentage = attempts.reduce((sum, a) => {
          const pct = parseFloat(a.percentage) || 0;
          return sum + pct;
        }, 0);
        const avgScore = sumPercentage / totalAttempts;
        
        console.log('📈 Admin Dashboard - Calculated Stats:', {
          totalAttempts: totalAttempts,
          sumPercentage: sumPercentage,
          avgScore: avgScore,
          avgScoreFormatted: avgScore.toFixed(1)
        });
        
        setStats(prev => ({
          ...prev,
          totalAttempts: totalAttempts,
          avgScore: avgScore.toFixed(1)
        }));

        // Set recent activity (last 10 attempts)
        setRecentActivity(attempts.slice(0, 10));
      } else {
        console.log('⚠️ Admin Dashboard - No attempts found in database', {
          attemptsNull: !attempts,
          attemptsLength: attempts?.length,
          error: attemptsError
        });
        // Still update stats with 0 if no attempts
        setStats(prev => ({
          ...prev,
          totalAttempts: 0,
          avgScore: 0
        }));
        setRecentActivity([]);
      }
    } catch (error) {
      console.error('Error loading admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-dashboard">
        <div className="loading">Loading admin dashboard...</div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>
          {isSuperAdmin ? '👑 Super Admin Dashboard' : '👨‍💼 Admin Dashboard'}
        </h1>
        <p>
          {activeTab === 'overall'
            ? (isSuperAdmin 
                ? 'Full system control - Can create Admin users' 
                : 'System-wide analytics and user management')
            : 'Manage classes and view class-level analytics'}
        </p>
      </div>

      {/* Tabs */}
      <div className="dashboard-tabs">
        <button
          className={`tab-button ${activeTab === 'overall' ? 'active' : ''}`}
          onClick={() => setActiveTab('overall')}
        >
          📊 Overall Analytics
        </button>
        <button
          className={`tab-button ${activeTab === 'classes' ? 'active' : ''}`}
          onClick={() => setActiveTab('classes')}
        >
          🎓 Class Analytics
        </button>
      </div>

      {activeTab === 'classes' && (
        <div className="tab-content">
          <ClassManagement userRole="admin" currentUserId={currentUserId} />
          {currentUserId && <ClassAnalytics userRole="admin" currentUserId={currentUserId} />}
        </div>
      )}

      {activeTab === 'overall' && (
        <div className="tab-content">
          {/* Statistics Section */}
          <div className="collapsible-section">
            <div
              className={`collapsible-header ${collapsedSections.stats ? 'collapsed' : ''}`}
              onClick={() => setCollapsedSections(prev => ({ ...prev, stats: !prev.stats }))}
            >
              <h3>📊 Statistics Overview</h3>
              <span className="collapsible-icon">▼</span>
            </div>
            <div className={`collapsible-content ${!collapsedSections.stats ? 'expanded' : ''}`}>
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>Total Users</h3>
                  <p className="stat-value">{stats.totalUsers}</p>
                </div>
                <div className="stat-card">
                  <h3>Students</h3>
                  <p className="stat-value">{stats.totalStudents}</p>
                </div>
                <div className="stat-card">
                  <h3>Teachers</h3>
                  <p className="stat-value">{stats.totalTeachers}</p>
                </div>
                <div className="stat-card">
                  <h3>Admins</h3>
                  <p className="stat-value">{stats.totalAdmins}</p>
                </div>
                <div className="stat-card">
                  <h3>Total Attempts</h3>
                  <p className="stat-value">{stats.totalAttempts}</p>
                </div>
                <div className="stat-card">
                  <h3>Average Score</h3>
                  <p className="stat-value">{stats.avgScore}%</p>
                </div>
              </div>
            </div>
          </div>

          {/* System Health & Usage Metrics */}
          <div className="collapsible-section">
            <div
              className={`collapsible-header ${collapsedSections.systemHealth ? 'collapsed' : ''}`}
              onClick={() => setCollapsedSections(prev => ({ ...prev, systemHealth: !prev.systemHealth }))}
            >
              <h3>💻 System Health & Usage Metrics</h3>
              <span className="collapsible-icon">▼</span>
            </div>
            <div className={`collapsible-content ${!collapsedSections.systemHealth ? 'expanded' : ''}`}>
              <SystemHealth />
            </div>
          </div>

          {/* Advanced Analytics Section */}
          {allAttempts.length > 0 && (
            <div className="collapsible-section">
              <div
                className={`collapsible-header ${collapsedSections.analytics ? 'collapsed' : ''}`}
                onClick={() => setCollapsedSections(prev => ({ ...prev, analytics: !prev.analytics }))}
              >
                <h3>📈 Advanced Analytics</h3>
                <span className="collapsible-icon">▼</span>
              </div>
              <div className={`collapsible-content ${!collapsedSections.analytics ? 'expanded' : ''}`}>
                <Analytics 
                  attempts={allAttempts}
                  students={users.filter(u => u.role === 'student')}
                  role={isSuperAdmin ? 'super-admin' : 'admin'}
                  stats={stats}
                />
              </div>
            </div>
          )}

          {/* User Management Section */}
          <div className="collapsible-section">
            <div
              className={`collapsible-header ${collapsedSections.userManagement ? 'collapsed' : ''}`}
              onClick={() => setCollapsedSections(prev => ({ ...prev, userManagement: !prev.userManagement }))}
            >
              <h3>👥 User Management</h3>
              <span className="collapsible-icon">▼</span>
            </div>
            <div className={`collapsible-content ${!collapsedSections.userManagement ? 'expanded' : ''}`}>
              <UserManagement users={users} onUpdate={loadAdminData} />
            </div>
          </div>

          {/* User Statistics Section */}
          <div className="collapsible-section">
            <div
              className={`collapsible-header ${collapsedSections.userStats ? 'collapsed' : ''}`}
              onClick={() => setCollapsedSections(prev => ({ ...prev, userStats: !prev.userStats }))}
            >
              <h3>📊 User Statistics</h3>
              <span className="collapsible-icon">▼</span>
            </div>
            <div className={`collapsible-content ${!collapsedSections.userStats ? 'expanded' : ''}`}>
              <UserStats />
            </div>
          </div>

          {/* User Approval Section */}
          <div className="collapsible-section">
            <div
              className={`collapsible-header ${collapsedSections.userApproval ? 'collapsed' : ''}`}
              onClick={() => setCollapsedSections(prev => ({ ...prev, userApproval: !prev.userApproval }))}
            >
              <h3>✅ User Approval</h3>
              <span className="collapsible-icon">▼</span>
            </div>
            <div className={`collapsible-content ${!collapsedSections.userApproval ? 'expanded' : ''}`}>
              <UserApproval />
            </div>
          </div>

          {/* Recent Activity Section */}
          <div className="collapsible-section">
            <div
              className={`collapsible-header ${collapsedSections.recentActivity ? 'collapsed' : ''}`}
              onClick={() => setCollapsedSections(prev => ({ ...prev, recentActivity: !prev.recentActivity }))}
            >
              <h3>🕐 Recent Activity</h3>
              <span className="collapsible-icon">▼</span>
            </div>
            <div className={`collapsible-content ${!collapsedSections.recentActivity ? 'expanded' : ''}`}>
              <div className="activity-list">
                {recentActivity.length > 0 ? (
                  recentActivity.map((attempt, idx) => (
                    <div key={idx} className="activity-item">
                      <div className="activity-info">
                        <strong>{attempt.subject_code || 'N/A'} - {attempt.subject_name || 'Unknown Subject'}</strong>
                        <span className="activity-paper">{attempt.paper_title || attempt.paper_id || 'Unknown Paper'}</span>
                        <span className="activity-details">
                          {attempt.total_questions ? `${attempt.correct_answers || 0}/${attempt.total_questions} correct` : ''}
                          {attempt.time_taken ? ` • ${Math.floor(attempt.time_taken / 60)} min` : ''}
                        </span>
                      </div>
                      <div className="activity-score">
                        <span className={`score-badge ${attempt.percentage >= 80 ? 'excellent' : attempt.percentage >= 60 ? 'good' : 'poor'}`}>
                          {attempt.percentage || 0}%
                        </span>
                        <span className="activity-date">
                          {new Date(attempt.submitted_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ textAlign: 'center', color: '#718096', padding: '20px' }}>
                    No recent activity
                  </p>
                )}
              </div>
            </div>
          </div>

        </div>
      )}

      {onBackToSubjects && (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button
            className="btn btn-secondary"
            onClick={onBackToSubjects}
          >
            ← Back to Subjects
          </button>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;

