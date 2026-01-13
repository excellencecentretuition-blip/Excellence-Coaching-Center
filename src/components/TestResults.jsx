import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import { getTestDetails, getStudentTestAttempts } from '../utils/testSystem';
import './TestResults.css';

function TestResults({ attemptId, onBack }) {
  const [attempt, setAttempt] = useState(null);
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadResults();
  }, [attemptId]);

  const loadResults = async () => {
    setLoading(true);
    setError('');
    try {
      // Get attempt details with question grades
      const { data: attemptData, error: attemptError } = await supabase
        .from('test_attempts')
        .select(`
          *,
          test:tests (
            id,
            title,
            subject_code,
            subject_name,
            total_marks
          ),
          test_question_grades (*)
        `)
        .eq('id', attemptId)
        .single();

      if (attemptError) throw attemptError;

      setAttempt(attemptData);

      // Get test details with questions
      if (attemptData.test_id) {
        const testResult = await getTestDetails(attemptData.test_id);
        if (testResult.success) {
          setTest(testResult.data);
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to load results');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading results...</div>;
  }

  if (error || !attempt) {
    return (
      <div className="test-results">
        <div className="error-message">{error || 'Results not found'}</div>
        {onBack && (
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back
          </button>
        )}
      </div>
    );
  }

  const results = attempt.teacher_modified_results || attempt.auto_graded_results || {};
  const isApproved = attempt.is_approved;

  if (!isApproved) {
    return (
      <div className="test-results">
        <div className="pending-approval">
          <h2>Test Submitted</h2>
          <p>Your test has been submitted successfully.</p>
          <p>Results will be available after your teacher reviews and approves your submission.</p>
          {onBack && (
            <button className="btn btn-secondary" onClick={onBack}>
              ← Back
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="test-results">
      <div className="results-header">
        <div>
          <h2>Test Results: {attempt.test?.title || 'Test'}</h2>
          <p className="test-subject-info">
            {attempt.test?.subject_code} - {attempt.test?.subject_name}
          </p>
        </div>
        {onBack && (
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back
          </button>
        )}
      </div>

      <div className="results-summary">
        <div className="summary-card">
          <div className="summary-label">Total Marks</div>
          <div className="summary-value">
            {results.obtainedMarks || 0} / {results.totalMarks || attempt.test?.total_marks || 0}
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-label">Percentage</div>
          <div className="summary-value">{results.percentage || 0}%</div>
        </div>
        <div className="summary-card">
          <div className="summary-label">Time Taken</div>
          <div className="summary-value">
            {attempt.time_taken_seconds
              ? `${Math.floor(attempt.time_taken_seconds / 60)} min ${attempt.time_taken_seconds % 60} sec`
              : 'N/A'}
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-label">Submitted</div>
          <div className="summary-value">
            {new Date(attempt.submitted_at).toLocaleString()}
          </div>
        </div>
      </div>

      {attempt.teacher_feedback && (
        <div className="teacher-feedback">
          <h3>Teacher Feedback</h3>
          <p>{attempt.teacher_feedback}</p>
        </div>
      )}

      {test && (
        <div className="detailed-results">
          <h3>Question Review</h3>
          {test.questions.map((question, index) => {
            const questionNumber = question.number || index + 1;
            const userAnswer = attempt.user_answers?.[questionNumber] || '';
            const detail = results.details?.[questionNumber] || {};
            // Safely get question grade with fallbacks
            let finalMarks = detail.marks || 0;
            let questionGrade = null;
            if (attempt.test_question_grades && Array.isArray(attempt.test_question_grades)) {
              questionGrade = attempt.test_question_grades.find(
                g => g.question_number === questionNumber
              );
              if (questionGrade) {
                // Use teacher_grade if set, otherwise auto_grade, otherwise detail.marks
                finalMarks = questionGrade.teacher_grade !== null && questionGrade.teacher_grade !== undefined
                  ? questionGrade.teacher_grade
                  : (questionGrade.auto_grade !== null && questionGrade.auto_grade !== undefined
                    ? questionGrade.auto_grade
                    : detail.marks || 0);
              }
            }

            return (
              <div key={questionNumber} className="result-question-card">
                <div className="result-question-header">
                  <span className="question-number">Q{questionNumber}</span>
                  <span className="question-marks">
                    {finalMarks} / {question.marks} marks
                  </span>
                </div>

                <div className="result-question-text">
                  {question.text}
                </div>

                {question.type === 'mcq' ? (
                  <>
                    <div className="result-answer-section">
                      <div className="result-answer">
                        <strong>Your Answer:</strong> {userAnswer || 'Not answered'}
                      </div>
                      <div className="result-correct">
                        <strong>Correct Answer:</strong> {question.correctAnswer}
                      </div>
                      <div className={`result-status ${detail.status === 'correct' ? 'correct' : detail.status === 'incorrect' ? 'incorrect' : 'unanswered'}`}>
                        {detail.status === 'correct' ? '✓ Correct' :
                         detail.status === 'incorrect' ? '✗ Incorrect' :
                         '⚪ Unanswered'}
                      </div>
                    </div>
                    {question.explanation && (
                      <div className="result-explanation">
                        <strong>Explanation:</strong> {question.explanation}
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <div className="result-answer-box">
                      <strong>Your Answer:</strong>
                      <div className="answer-text-display">
                        {userAnswer || 'No answer provided'}
                      </div>
                    </div>
                    <div className="result-model-answer">
                      <strong>Model Answer:</strong>
                      <div className="answer-text-display">
                        {question.modelAnswer}
                      </div>
                    </div>
                    {question.markingPoints && question.markingPoints.length > 0 && (
                      <div className="result-marking-points">
                        <strong>Key Points:</strong>
                        <ul>
                          {question.markingPoints.map((point, idx) => (
                            <li key={idx}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {questionGrade?.teacher_feedback && (
                      <div className="question-feedback">
                        <strong>Teacher Feedback:</strong>
                        <p>{questionGrade.teacher_feedback}</p>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default TestResults;

