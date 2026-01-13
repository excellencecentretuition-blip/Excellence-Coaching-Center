import React, { useState, useEffect } from 'react';
import { getStudentTests, getStudentTestAttempts } from '../utils/testSystem';
import './StudentTestList.css';

function StudentTestList({ onTakeTest, onViewResults }) {
  const [tests, setTests] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [activeTab, setActiveTab] = useState('available'); // 'available' or 'history'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    
    const [testsResult, attemptsResult] = await Promise.all([
      getStudentTests(),
      getStudentTestAttempts(),
    ]);

    if (testsResult.success) {
      setTests(testsResult.data || []);
    } else {
      setError(testsResult.error || 'Failed to load tests');
    }

    if (attemptsResult.success) {
      setAttempts(attemptsResult.data || []);
    }

    setLoading(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleString();
  };

  const isTestAvailable = (test) => {
    const now = new Date();
    if (!test.is_published) return false;
    if (test.start_date && new Date(test.start_date) > now) return false;
    if (test.end_date && new Date(test.end_date) < now) return false;
    return true;
  };

  const hasSubmittedAttempt = (testId) => {
    return attempts.some(attempt => 
      attempt.test_id === testId && attempt.submitted_at
    );
  };

  const getTestStatus = (test) => {
    const now = new Date();
    if (!test.is_published) return { text: 'Not Published', color: '#718096', available: false };
    if (test.start_date && new Date(test.start_date) > now) {
      return { text: `Starts: ${formatDate(test.start_date)}`, color: '#667eea', available: false };
    }
    if (test.end_date && new Date(test.end_date) < now) {
      return { text: 'Ended', color: '#ef4444', available: false };
    }
    return { text: 'Available', color: '#10b981', available: true };
  };

  if (loading) {
    return <div className="loading">Loading tests...</div>;
  }

  return (
    <div className="student-test-list">
      <div className="test-list-header">
        <h2>Tests</h2>
        <button className="btn btn-secondary" onClick={loadData}>
          Refresh
        </button>
      </div>

      <div className="test-tabs">
        <button
          className={`tab-button ${activeTab === 'available' ? 'active' : ''}`}
          onClick={() => setActiveTab('available')}
        >
          Available Tests
        </button>
        <button
          className={`tab-button ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          My Test History
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {activeTab === 'available' && tests.length === 0 ? (
        <div className="empty-state">
          <p>No tests available at the moment.</p>
          <p className="empty-subtext">Your teacher will assign tests to you.</p>
        </div>
      ) : (
        <div className="tests-grid">
          {tests.map(test => {
            const status = getTestStatus(test);
            const available = isTestAvailable(test);
            const hasAttempt = hasSubmittedAttempt(test.id);

            return (
              <div key={test.id} className={`test-card ${available && !hasAttempt ? 'available' : ''}`}>
                <div className="test-card-header">
                  <h3>{test.title}</h3>
                  <span className="test-status" style={{ color: status.color }}>
                    {status.text}
                  </span>
                </div>

                <div className="test-card-body">
                  <p className="test-subject">
                    {test.subject_code} - {test.subject_name}
                  </p>
                  {test.description && (
                    <p className="test-description">{test.description}</p>
                  )}

                  <div className="test-details">
                    <div className="test-detail-item">
                      <strong>Total Marks:</strong> {test.total_marks}
                    </div>
                    {test.time_limit_minutes && (
                      <div className="test-detail-item">
                        <strong>Time Limit:</strong> {test.time_limit_minutes} minutes
                      </div>
                    )}
                    {test.start_date && (
                      <div className="test-detail-item">
                        <strong>Start:</strong> {formatDate(test.start_date)}
                      </div>
                    )}
                    {test.end_date && (
                      <div className="test-detail-item">
                        <strong>End:</strong> {formatDate(test.end_date)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="test-card-actions">
                  {hasAttempt ? (
                    <button className="btn btn-secondary" disabled>
                      Already Submitted
                    </button>
                  ) : available ? (
                    <button
                      className="btn btn-primary"
                      onClick={() => onTakeTest(test.id)}
                    >
                      Start Test
                    </button>
                  ) : (
                    <button className="btn btn-secondary" disabled>
                      Not Available
                    </button>
                  )}
                </div>
              </div>
            );
          }          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="test-history">
          {attempts.length === 0 ? (
            <div className="empty-state">
              <p>No test attempts yet.</p>
            </div>
          ) : (
            <div className="attempts-list">
              {attempts.map(attempt => {
                const results = attempt.teacher_modified_results || attempt.auto_graded_results || {};
                const isApproved = attempt.is_approved;
                
                return (
                  <div key={attempt.id} className={`attempt-card ${isApproved ? 'approved' : 'pending'}`}>
                    <div className="attempt-header">
                      <h3>{attempt.test?.title || 'Test'}</h3>
                      <span className={`attempt-status ${isApproved ? 'approved' : 'pending'}`}>
                        {isApproved ? '✓ Approved' : '⏳ Pending Review'}
                      </span>
                    </div>
                    <div className="attempt-details">
                      <p className="attempt-subject">
                        {attempt.test?.subject_code} - {attempt.test?.subject_name}
                      </p>
                      {isApproved && results.percentage !== null && (
                        <div className="attempt-score">
                          Score: {results.obtainedMarks || 0}/{results.totalMarks || attempt.test?.total_marks || 0} ({results.percentage || 0}%)
                        </div>
                      )}
                      <div className="attempt-meta">
                        <span>Submitted: {new Date(attempt.submitted_at).toLocaleString()}</span>
                        {attempt.time_taken_seconds && (
                          <span>Time: {Math.floor(attempt.time_taken_seconds / 60)} min</span>
                        )}
                      </div>
                    </div>
                    {isApproved && onViewResults && (
                      <div className="attempt-actions">
                        <button
                          className="btn btn-primary"
                          onClick={() => onViewResults(attempt.id)}
                        >
                          View Results
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default StudentTestList;

