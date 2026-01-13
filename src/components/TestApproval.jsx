import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import { getTestDetails, getTestAttemptsForReview, updateQuestionGrade, approveTestAttempt } from '../utils/testSystem';
import './TestApproval.css';

function TestApproval({ testId, onBack }) {
  const [test, setTest] = useState(null);
  const [attempts, setAttempts] = useState([]);
  const [selectedAttempt, setSelectedAttempt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadData();
  }, [testId]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [testResult, attemptsResult] = await Promise.all([
        getTestDetails(testId),
        getTestAttemptsForReview(testId),
      ]);

      if (testResult.success) {
        setTest(testResult.data);
      } else {
        setError(testResult.error);
      }

      if (attemptsResult.success) {
        // Load question grades for each attempt
        const attemptsWithGrades = await Promise.all(
          (attemptsResult.data || []).map(async (attempt) => {
            const { data: grades } = await supabase
              .from('test_question_grades')
              .select('*')
              .eq('attempt_id', attempt.id);
            return { ...attempt, test_question_grades: grades || [] };
          })
        );
        setAttempts(attemptsWithGrades);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGradeChange = async (attemptId, questionNumber, marks) => {
    setSaving(true);
    try {
      const result = await updateQuestionGrade(attemptId, questionNumber, marks, null);
      if (result.success) {
        // Reload attempt data with grades
        const { data: updatedAttempt } = await supabase
          .from('test_attempts')
          .select('*')
          .eq('id', attemptId)
          .single();

        const { data: grades } = await supabase
          .from('test_question_grades')
          .select('*')
          .eq('attempt_id', attemptId);

        setSelectedAttempt({ ...updatedAttempt, test_question_grades: grades || [] });
        loadData();
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleApprove = async (attemptId, feedback) => {
    if (!window.confirm('Approve this test submission? Student will be able to see results.')) {
      return;
    }

    setSaving(true);
    try {
      const result = await approveTestAttempt(attemptId, feedback);
      if (result.success) {
        loadData();
        setSelectedAttempt(null);
        alert('Test approved successfully!');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const getQuestionGrade = (attempt, questionNumber) => {
    // Check if question grades exist
    if (!attempt.test_question_grades || !Array.isArray(attempt.test_question_grades)) {
      // Fallback to auto_graded_results if question grades not loaded
      const autoResults = attempt.auto_graded_results?.details?.[questionNumber];
      if (autoResults) {
        return autoResults.marks || 0;
      }
      return 0;
    }
    
    const grade = attempt.test_question_grades.find(
      g => g.question_number === questionNumber
    );
    
    if (!grade) {
      // Fallback to auto_graded_results
      const autoResults = attempt.auto_graded_results?.details?.[questionNumber];
      return autoResults?.marks || 0;
    }
    
    // Use teacher_grade if set, otherwise auto_grade
    return grade.teacher_grade !== null && grade.teacher_grade !== undefined 
      ? grade.teacher_grade 
      : (grade.auto_grade !== null && grade.auto_grade !== undefined ? grade.auto_grade : 0);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!test) {
    return <div className="error-message">Test not found</div>;
  }

  return (
    <div className="test-approval">
      <div className="test-approval-header">
        <h2>Review Test Submissions: {test.title}</h2>
        {onBack && (
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="approval-layout">
        <div className="attempts-list">
          <h3>Submissions ({attempts.length})</h3>
          {attempts.length === 0 ? (
            <p className="empty-text">No submissions yet</p>
          ) : (
            attempts.map(attempt => {
              const results = attempt.teacher_modified_results || attempt.auto_graded_results || {};
              const isApproved = attempt.is_approved;
              
              return (
                <div
                  key={attempt.id}
                  className={`attempt-item ${selectedAttempt?.id === attempt.id ? 'selected' : ''} ${isApproved ? 'approved' : ''}`}
                  onClick={() => setSelectedAttempt(attempt)}
                >
                  <div className="attempt-student">
                    {attempt.student?.email || 'Unknown Student'}
                  </div>
                  <div className="attempt-meta">
                    <span>Submitted: {new Date(attempt.submitted_at).toLocaleString()}</span>
                    {results.percentage !== null && (
                      <span className="attempt-score">
                        {results.obtainedMarks || 0}/{results.totalMarks || test.total_marks} ({results.percentage || 0}%)
                      </span>
                    )}
                  </div>
                  {isApproved && (
                    <span className="approved-badge">✓ Approved</span>
                  )}
                </div>
              );
            })
          )}
        </div>

        {selectedAttempt && (
          <div className="attempt-review">
            <div className="review-header">
              <h3>Review Submission</h3>
              {selectedAttempt.is_approved && (
                <span className="approved-badge">Approved</span>
              )}
            </div>

            <div className="review-content">
              {test.questions.map((question, index) => {
                const questionNumber = question.number || index + 1;
                const userAnswer = selectedAttempt.user_answers?.[questionNumber] || '';
                const currentGrade = getQuestionGrade(selectedAttempt, questionNumber);
                const maxMarks = question.marks;

                return (
                  <div key={questionNumber} className="review-question">
                    <div className="review-question-header">
                      <span className="question-number">Q{questionNumber}</span>
                      <span className="question-marks">({maxMarks} marks)</span>
                    </div>

                    <div className="review-question-text">
                      {question.text}
                    </div>

                    {question.type === 'mcq' ? (
                      <>
                        <div className="review-answer">
                          <strong>Student Answer:</strong> {userAnswer || 'Not answered'}
                        </div>
                        <div className="review-correct">
                          <strong>Correct Answer:</strong> {question.correctAnswer}
                        </div>
                        <div className="grade-input">
                          <label>Marks: </label>
                          <input
                            type="number"
                            min="0"
                            max={maxMarks}
                            value={currentGrade}
                            onChange={(e) => handleGradeChange(
                              selectedAttempt.id,
                              questionNumber,
                              parseInt(e.target.value) || 0
                            )}
                            disabled={selectedAttempt.is_approved || saving}
                          />
                          <span> / {maxMarks}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="review-answer-box">
                          <strong>Student Answer:</strong>
                          <div className="answer-text">
                            {userAnswer || 'No answer provided'}
                          </div>
                        </div>
                        <div className="review-model-answer">
                          <strong>Model Answer:</strong>
                          <div className="answer-text">
                            {question.modelAnswer}
                          </div>
                        </div>
                        {question.markingPoints && question.markingPoints.length > 0 && (
                          <div className="review-marking-points">
                            <strong>Marking Points:</strong>
                            <ul>
                              {question.markingPoints.map((point, idx) => (
                                <li key={idx}>{point}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div className="grade-input">
                          <label>Marks: </label>
                          <input
                            type="number"
                            min="0"
                            max={maxMarks}
                            value={currentGrade}
                            onChange={(e) => handleGradeChange(
                              selectedAttempt.id,
                              questionNumber,
                              parseInt(e.target.value) || 0
                            )}
                            disabled={selectedAttempt.is_approved || saving}
                          />
                          <span> / {maxMarks}</span>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {!selectedAttempt.is_approved && (
              <div className="review-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => handleApprove(selectedAttempt.id, '')}
                  disabled={saving}
                >
                  {saving ? 'Saving...' : '✓ Approve Test'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default TestApproval;

