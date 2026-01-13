import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import { getTeacherTests } from '../utils/testSystem';
import './TestManagement.css';

function TestManagement({ onCreateTest, onReviewTest }) {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTests();
  }, []);

  const loadTests = async () => {
    setLoading(true);
    setError('');
    const result = await getTeacherTests();
    if (result.success) {
      setTests(result.data || []);
    } else {
      setError(result.error || 'Failed to load tests');
    }
    setLoading(false);
  };

  const handleDeleteTest = async (testId) => {
    if (!window.confirm('Are you sure you want to delete this test? This action cannot be undone.')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('tests')
        .delete()
        .eq('id', testId);

      if (error) throw error;
      loadTests();
    } catch (err) {
      setError(err.message || 'Failed to delete test');
    }
  };

  const handleTogglePublish = async (test) => {
    try {
      const { error } = await supabase
        .from('tests')
        .update({ is_published: !test.is_published })
        .eq('id', test.id);

      if (error) throw error;
      loadTests();
    } catch (err) {
      setError(err.message || 'Failed to update test');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not set';
    return new Date(dateString).toLocaleString();
  };

  const getTestStatus = (test) => {
    const now = new Date();
    if (!test.is_published) return { text: 'Draft', color: '#718096' };
    if (test.start_date && new Date(test.start_date) > now) {
      return { text: 'Scheduled', color: '#667eea' };
    }
    if (test.end_date && new Date(test.end_date) < now) {
      return { text: 'Ended', color: '#ef4444' };
    }
    return { text: 'Active', color: '#10b981' };
  };

  if (loading) {
    return <div className="loading">Loading tests...</div>;
  }

  return (
    <div className="test-management">
      <div className="test-management-header">
        <h2>Test Management</h2>
        <button className="btn btn-primary" onClick={onCreateTest}>
          + Create New Test
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {tests.length === 0 ? (
        <div className="empty-state">
          <p>No tests created yet.</p>
          <button className="btn btn-primary" onClick={onCreateTest}>
            Create Your First Test
          </button>
        </div>
      ) : (
        <div className="tests-grid">
          {tests.map(test => {
            const status = getTestStatus(test);
            return (
              <div key={test.id} className="test-card">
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
                    <div className="test-detail-item">
                      <strong>Created:</strong> {formatDate(test.created_at)}
                    </div>
                  </div>
                </div>

                <div className="test-card-actions">
                  <button
                    className="btn btn-secondary btn-small"
                    onClick={() => onReviewTest(test.id)}
                  >
                    Review Submissions
                  </button>
                  <button
                    className="btn btn-secondary btn-small"
                    onClick={() => handleTogglePublish(test)}
                  >
                    {test.is_published ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    className="btn btn-danger btn-small"
                    onClick={() => handleDeleteTest(test.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default TestManagement;

