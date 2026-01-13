import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import Analytics from './Analytics';
import ClassManagement from './ClassManagement';
import ClassAnalytics from './ClassAnalytics';
import TestManagement from './TestManagement';
import TestCreation from './TestCreation';
import TestApproval from './TestApproval';
import UserApproval from './UserApproval';
import './TeacherDashboard.css';

function TeacherDashboard({ onBackToSubjects = null }) {
  const [activeTab, setActiveTab] = useState('students'); // 'students', 'classes', or 'tests'
  const [testView, setTestView] = useState('list'); // 'list', 'create', or 'approve'
  const [selectedTestId, setSelectedTestId] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalAttempts: 0,
    avgScore: 0,
    activeStudents: 0
  });
  const [recentAttempts, setRecentAttempts] = useState([]);
  const [allAttempts, setAllAttempts] = useState([]); // Store all attempts for analytics
  const [students, setStudents] = useState([]);

  useEffect(() => {
    loadTeacherData();
    const interval = setInterval(loadTeacherData, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const loadTeacherData = async () => {
    try {
      // Get current teacher's user ID
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Load teacher profile to check assignments
      const { data: teacherProfile } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      setCurrentUser(teacherProfile);
      setCurrentUserId(user.id);

      // Get student attempts - Teachers can ONLY see assigned students
      let studentIds = null;
      
      // Always filter by assigned students for teachers
      if (teacherProfile) {
        const { data: assignedStudents } = await supabase
          .from('user_profiles')
          .select('id')
          .eq('assigned_teacher_id', user.id)
          .eq('role', 'student');
        
        if (assignedStudents && assignedStudents.length > 0) {
          studentIds = assignedStudents.map(s => s.id);
        } else {
          // Teacher has no assigned students - show empty
          setStats({
            totalStudents: 0,
            totalAttempts: 0,
            avgScore: 0,
            activeStudents: 0
          });
          setRecentAttempts([]);
          setStudents([]);
          setLoading(false);
          return;
        }
      }

      // Build query - ONLY for assigned students
      if (!studentIds || studentIds.length === 0) {
        // No assigned students - show empty
        setStats({
          totalStudents: 0,
          totalAttempts: 0,
          avgScore: 0,
          activeStudents: 0
        });
        setRecentAttempts([]);
        setStudents([]);
        setLoading(false);
        return;
      }

      // Load ALL assigned students first (even if they have no attempts)
      // IMPORTANT: user_profiles.id should match auth.users.id
      const { data: allAssignedStudents, error: studentsError } = await supabase
        .from('user_profiles')
        .select('id, full_name, email, assigned_teacher_id')
        .eq('assigned_teacher_id', user.id)
        .eq('role', 'student');

      if (studentsError) {
        console.error('Error loading assigned students:', studentsError);
      }

      // Set students list (all assigned students, even without attempts)
      if (allAssignedStudents) {
        setStudents(allAssignedStudents);
      }

      console.log('🔍 Teacher Dashboard Debug:', {
        teacherEmail: user.email,
        teacherId: user.id,
        assignedStudents: allAssignedStudents?.map(s => ({ id: s.id, email: s.email, name: s.full_name })),
        studentIdsToQuery: studentIds
      });

      // Now load attempts for assigned students
      // IMPORTANT: user_profiles.id should match auth.users.id (which is what attempts use)
      // But to be safe, we'll query attempts directly using the profile IDs
      // If they don't match, we need to get auth user IDs from emails
      
      const studentIdsForQuery = allAssignedStudents ? allAssignedStudents.map(s => s.id) : (studentIds || []);
      
      console.log('📝 Querying attempts for student profile IDs:', studentIdsForQuery);

      // If no student IDs, exit early
      if (!studentIdsForQuery || studentIdsForQuery.length === 0) {
        console.log('⚠️ No student IDs to query');
        setStats({
          totalStudents: allAssignedStudents ? allAssignedStudents.length : 0,
          totalAttempts: 0,
          avgScore: 0,
          activeStudents: 0
        });
        setRecentAttempts([]);
        setLoading(false);
        return;
      }

            // Query attempts using profile IDs (should match auth user IDs)
            // Get more attempts for analytics (limit 500 for comprehensive analytics)
            const { data: attempts, error: attemptsError } = await supabase
              .from('student_attempts')
              .select('*')
              .in('user_id', studentIdsForQuery)
              .order('submitted_at', { ascending: false })
              .limit(500);
            
            // Store all attempts for analytics
            if (attempts) {
              setAllAttempts(attempts);
            }

      if (attemptsError) {
        console.error('Error loading attempts:', attemptsError);
        console.error('Attempts error details:', {
          message: attemptsError.message,
          details: attemptsError.details,
          hint: attemptsError.hint,
          code: attemptsError.code
        });
        // Continue even if attempts fail - set empty stats
        setStats({
          totalStudents: allAssignedStudents ? allAssignedStudents.length : 0,
          totalAttempts: 0,
          avgScore: 0,
          activeStudents: 0
        });
        setRecentAttempts([]);
        setLoading(false);
        return;
      }

      console.log('📊 Teacher Dashboard Data:', {
        assignedStudentsCount: allAssignedStudents?.length || 0,
        studentIdsFromFilter: studentIds?.length || 0,
        studentIdsForQuery: studentIdsForQuery?.length || 0,
        studentIds: studentIdsForQuery,
        attemptsFound: attempts?.length || 0,
        attemptsSample: attempts?.slice(0, 3) || [],
        attemptsError: attemptsError
      });

      // Also query ALL attempts to see what user_ids exist (for debugging)
      const { data: allAttemptsDebug, error: debugError } = await supabase
        .from('student_attempts')
        .select('user_id, subject_code, percentage, submitted_at')
        .limit(20);
      
      console.log('🔎 DEBUG: Sample attempts from database:', {
        totalInSample: allAttemptsDebug?.length || 0,
        sample: allAttemptsDebug,
        userIdsInSample: allAttemptsDebug ? [...new Set(allAttemptsDebug.map(a => a.user_id))] : [],
        error: debugError
      });
      
      // Check if student profile IDs match any user_ids in attempts
      if (allAttemptsDebug && allAssignedStudents) {
        const attemptUserIds = new Set(allAttemptsDebug.map(a => a.user_id));
        const studentProfileIds = new Set(allAssignedStudents.map(s => s.id));
        const matching = [...attemptUserIds].filter(id => studentProfileIds.has(id));
        console.log('🔍 ID Matching Check:', {
          attemptUserIds: [...attemptUserIds],
          studentProfileIds: [...studentProfileIds],
          matching: matching,
          doTheyMatch: matching.length > 0
        });
      }

      // Calculate statistics from attempts
      if (attempts && attempts.length > 0) {
        console.log('✅ Found attempts, calculating stats:', {
          attemptsCount: attempts.length,
          firstAttempt: attempts[0],
          percentages: attempts.map(a => a.percentage)
        });
        
        const uniqueStudents = new Set(attempts.map(a => a.user_id));
        const totalAttempts = attempts.length;
        const sumPercentage = attempts.reduce((sum, a) => {
          const pct = parseFloat(a.percentage) || 0;
          return sum + pct;
        }, 0);
        const avgScore = sumPercentage / totalAttempts;
        
        console.log('📊 Calculation details:', {
          totalAttempts,
          sumPercentage,
          avgScore,
          uniqueStudents: uniqueStudents.size
        });
        
        // Get active students (submitted in last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        const activeStudentIds = new Set(
          attempts
            .filter(a => {
              if (!a.submitted_at) return false;
              const submitDate = new Date(a.submitted_at);
              return submitDate >= sevenDaysAgo;
            })
            .map(a => a.user_id)
        );

        const calculatedStats = {
          totalStudents: allAssignedStudents ? allAssignedStudents.length : uniqueStudents.size,
          totalAttempts: totalAttempts,
          avgScore: avgScore.toFixed(1),
          activeStudents: activeStudentIds.size
        };

        console.log('📈 Calculated Stats:', calculatedStats);

              setStats(calculatedStats);

              // Set recent attempts (last 10 for display)
              const recent = attempts.slice(0, 10);
              console.log('📋 Recent Attempts:', recent);
              setRecentAttempts(recent);
              
              // Store all attempts for analytics
              setAllAttempts(attempts);
      } else {
        console.log('⚠️ No attempts found for assigned students');
        // No attempts yet, but show assigned students
        setStats({
          totalStudents: allAssignedStudents ? allAssignedStudents.length : 0,
          totalAttempts: 0,
          avgScore: 0,
          activeStudents: 0
        });
              setRecentAttempts([]);
              setAllAttempts([]);
            }
          } catch (error) {
            console.error('Error loading teacher data:', error);
          } finally {
            setLoading(false);
          }
        };

  if (loading) {
    return (
      <div className="teacher-dashboard">
        <div className="loading">Loading teacher dashboard...</div>
      </div>
    );
  }

  return (
    <div className="teacher-dashboard">
      <div className="teacher-header">
        <h1>👨‍🏫 Teacher Dashboard</h1>
        <p>
          {activeTab === 'students' 
            ? (students.length === 0 
                ? 'No students assigned to you yet. Contact admin for student assignments.' 
                : `Viewing ${students.length} assigned ${students.length === 1 ? 'student' : 'students'}`)
            : 'Manage your classes and view class analytics'}
        </p>
      </div>

      {/* Tabs */}
      <div className="dashboard-tabs">
        <button
          className={`tab-button ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          📚 My Students
        </button>
        <button
          className={`tab-button ${activeTab === 'classes' ? 'active' : ''}`}
          onClick={() => setActiveTab('classes')}
        >
          🎓 My Classes
        </button>
        <button
          className={`tab-button ${activeTab === 'tests' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('tests');
            setTestView('list');
            setSelectedTestId(null);
          }}
        >
          📝 Tests
        </button>
        <button
          className={`tab-button ${activeTab === 'approval' ? 'active' : ''}`}
          onClick={() => setActiveTab('approval')}
        >
          ✅ User Approval
        </button>
      </div>

      {activeTab === 'classes' && (
        <div className="tab-content">
          <ClassManagement userRole="teacher" currentUserId={currentUserId} />
          {currentUserId && <ClassAnalytics userRole="teacher" currentUserId={currentUserId} />}
        </div>
      )}

      {activeTab === 'tests' && (
        <div className="tab-content">
          {testView === 'list' && (
            <TestManagement
              onCreateTest={() => setTestView('create')}
              onReviewTest={(testId) => {
                setSelectedTestId(testId);
                setTestView('approve');
              }}
            />
          )}
          {testView === 'create' && (
            <TestCreation
              onBack={() => setTestView('list')}
            />
          )}
          {testView === 'approve' && selectedTestId && (
            <TestApproval
              testId={selectedTestId}
              onBack={() => {
                setTestView('list');
                setSelectedTestId(null);
              }}
            />
          )}
        </div>
      )}

      {activeTab === 'approval' && (
        <div className="tab-content">
          <UserApproval />
        </div>
      )}

      {activeTab === 'students' && (
        <div className="tab-content">

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Students</h3>
          <p className="stat-value">{stats.totalStudents}</p>
        </div>
        <div className="stat-card">
          <h3>Total Attempts</h3>
          <p className="stat-value">{stats.totalAttempts}</p>
        </div>
        <div className="stat-card">
          <h3>Average Score</h3>
          <p className="stat-value">{stats.avgScore}%</p>
        </div>
        <div className="stat-card">
          <h3>Active Students</h3>
          <p className="stat-value">{stats.activeStudents}</p>
          <p className="stat-subtitle">Last 7 days</p>
        </div>
      </div>

      {/* Advanced Analytics Section */}
      {allAttempts.length > 0 && (
        <Analytics 
          attempts={allAttempts}
          students={students}
          role="teacher"
          stats={stats}
        />
      )}

      <div className="sections-grid">
        <div className="section-card">
          <h2>Recent Attempts</h2>
          <div className="attempts-list">
            {recentAttempts && recentAttempts.length > 0 ? (
              recentAttempts.map((attempt, idx) => {
                const student = students.find(s => s.id === attempt.user_id);
                return (
                  <div key={idx} className="attempt-item">
                    <div className="attempt-info">
                      <strong>{student?.full_name || student?.email || 'Unknown'}</strong>
                      <span className="attempt-subject">
                        {attempt.subject_code || 'N/A'} - {attempt.subject_name || attempt.paper_title || 'Unknown'}
                      </span>
                      <span className="attempt-details">
                        {attempt.total_questions ? `${attempt.correct_answers || 0}/${attempt.total_questions} correct` : ''}
                        {attempt.time_taken ? ` • ${Math.floor(attempt.time_taken / 60)} min` : ''}
                        {attempt.paper_title ? ` • ${attempt.paper_title}` : attempt.paper_id ? ` • ${attempt.paper_id}` : ''}
                      </span>
                    </div>
                    <div className="attempt-score">
                      <span className={`score-badge ${attempt.percentage >= 80 ? 'excellent' : attempt.percentage >= 60 ? 'good' : 'poor'}`}>
                        {attempt.percentage || 0}%
                      </span>
                      <span className="attempt-date">
                        {attempt.submitted_at ? new Date(attempt.submitted_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        }) : 'N/A'}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <p style={{ textAlign: 'center', color: '#718096', padding: '20px' }}>
                {students.length === 0 
                  ? 'No students assigned yet' 
                  : 'No attempts yet from assigned students'}
              </p>
            )}
          </div>
        </div>

        <div className="section-card">
          <h2>All Students</h2>
          <div className="students-list">
            {students.length > 0 ? (
              students.map((student) => (
                <div key={student.id} className="student-item">
                  <div>
                    <strong>{student.full_name || student.email}</strong>
                    <p style={{ margin: '5px 0 0 0', fontSize: '0.9rem', color: '#718096' }}>
                      {student.email}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ textAlign: 'center', color: '#718096', padding: '20px' }}>
                No students found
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

export default TeacherDashboard;

