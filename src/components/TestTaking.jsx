import React, { useState, useEffect, useRef } from 'react';
import { getTestDetails, submitTestAttempt, hasStudentAttemptedTest } from '../utils/testSystem';
import TheoryQuestionReview from './TheoryQuestionReview';
import TopicalPaperReview from './TopicalPaperReview';
import './TestTaking.css';

function TestTaking({ testId, onBack, onSubmit }) {
  const [test, setTest] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [hasAttempt, setHasAttempt] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    checkExistingAttempt();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [testId]);

  const checkExistingAttempt = async () => {
    const result = await hasStudentAttemptedTest(testId);
    if (result.success && result.hasAttempt) {
      setHasAttempt(true);
      setError('You have already submitted this test. You cannot retake it.');
      setLoading(false);
    } else {
      loadTest();
    }
  };

  useEffect(() => {
    if (test && test.time_limit_minutes && startTime) {
      startTimer();
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [test, startTime]);

  const loadTest = async () => {
    setLoading(true);
    setError('');
    const result = await getTestDetails(testId);
    if (result.success) {
      setTest(result.data);
      setStartTime(new Date());
    } else {
      setError(result.error || 'Failed to load test');
    }
    setLoading(false);
  };

  const startTimer = () => {
    const totalSeconds = test.time_limit_minutes * 60;
    setTimeRemaining(totalSeconds);

    intervalRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (questionNum, answer) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionNum]: answer,
    }));
  };

  const handleAnswerChange = (questionNum, answer) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionNum]: answer,
    }));
  };

  const handleClearAnswers = () => {
    if (window.confirm('Are you sure you want to clear all answers?')) {
      setUserAnswers({});
    }
  };

  const handleAutoSubmit = async () => {
    alert('Time is up! Submitting your test automatically...');
    await handleSubmit();
  };

  const handleSubmit = async () => {
    if (Object.keys(userAnswers).length === 0) {
      if (!window.confirm('You have not answered any questions. Submit anyway?')) {
        return;
      }
    }

    if (!window.confirm('Are you sure you want to submit? You cannot change answers after submission.')) {
      return;
    }

    setLoading(true);
    setError('');

    const timeTaken = startTime ? Math.round((new Date() - startTime) / 1000) : 0;

    const result = await submitTestAttempt(testId, userAnswers, timeTaken);
    setLoading(false);

    if (result.success) {
      if (onSubmit) {
        onSubmit(result.data);
      }
    } else {
      setError(result.error || 'Failed to submit test');
    }
  };

  if (loading && !test && !hasAttempt) {
    return <div className="loading">Loading test...</div>;
  }

  if (hasAttempt) {
    return (
      <div className="test-taking">
        <div className="error-message">
          <h2>Test Already Submitted</h2>
          <p>You have already submitted this test. You cannot retake it.</p>
          <p>Please check your test history to view your results once they are approved.</p>
        </div>
        {onBack && (
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back
          </button>
        )}
      </div>
    );
  }

  if (error && !test) {
    return (
      <div className="test-taking">
        <div className="error-message">{error}</div>
        {onBack && (
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back
          </button>
        )}
      </div>
    );
  }

  if (!test) return null;

  // Check if test has both MCQ and theory questions
  const hasMCQ = test.questions.some(q => q.type === 'mcq');
  const hasTheory = test.questions.some(q => q.type === 'theory');
  const isMixed = hasMCQ && hasTheory;

  // Separate questions by type
  const mcqQuestions = test.questions.filter(q => q.type === 'mcq');
  const theoryQuestions = test.questions.filter(q => q.type === 'theory');

  // Format for components
  const formatPaperData = (questions) => ({
    questions: questions.map((q, index) => ({
      number: q.number || index + 1,
      text: q.text,
      image: q.image,
      options: q.options || {},
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      marks: q.marks,
      modelAnswer: q.modelAnswer,
      markingPoints: q.markingPoints,
      answerRows: q.answerRows,
    })),
  });

  return (
    <div className="test-taking">
      <div className="test-taking-header">
        <div>
          <h2>{test.title}</h2>
          <p className="test-subject-info">
            {test.subject_code} - {test.subject_name} | Total Marks: {test.total_marks}
          </p>
        </div>
        <div className="test-header-actions">
          {timeRemaining !== null && (
            <div className={`timer ${timeRemaining < 300 ? 'timer-warning' : ''}`}>
              ⏱️ {formatTime(timeRemaining)}
            </div>
          )}
          {onBack && (
            <button className="btn btn-secondary" onClick={onBack}>
              ← Back
            </button>
          )}
        </div>
      </div>

      {test.description && (
        <div className="test-description-box">
          <strong>Instructions:</strong> {test.description}
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      <div className="test-content">
        {isMixed ? (
          <>
            {hasMCQ && (
              <div className="test-section">
                <h3>Multiple Choice Questions</h3>
                <TopicalPaperReview
                  paperData={formatPaperData(mcqQuestions)}
                  totalQuestions={mcqQuestions.length}
                  userAnswers={userAnswers}
                  onAnswerSelect={handleAnswerSelect}
                  onClearAnswers={handleClearAnswers}
                  onSubmit={handleSubmit}
                  onBackToPapers={onBack}
                />
              </div>
            )}
            {hasTheory && (
              <div className="test-section">
                <h3>Theory Questions</h3>
                <TheoryQuestionReview
                  paperData={formatPaperData(theoryQuestions)}
                  totalQuestions={theoryQuestions.length}
                  userAnswers={userAnswers}
                  onAnswerChange={handleAnswerChange}
                  onClearAnswers={handleClearAnswers}
                  onSubmit={handleSubmit}
                  onBackToPapers={onBack}
                />
              </div>
            )}
          </>
        ) : hasMCQ ? (
          <TopicalPaperReview
            paperData={formatPaperData(test.questions)}
            totalQuestions={test.questions.length}
            userAnswers={userAnswers}
            onAnswerSelect={handleAnswerSelect}
            onClearAnswers={handleClearAnswers}
            onSubmit={handleSubmit}
            onBackToPapers={onBack}
          />
        ) : (
          <TheoryQuestionReview
            paperData={formatPaperData(test.questions)}
            totalQuestions={test.questions.length}
            userAnswers={userAnswers}
            onAnswerChange={handleAnswerChange}
            onClearAnswers={handleClearAnswers}
            onSubmit={handleSubmit}
            onBackToPapers={onBack}
          />
        )}
      </div>

      <div className="test-footer">
        <div className="answer-summary">
          Answered: {Object.keys(userAnswers).length} / {test.questions.length}
        </div>
        <button className="btn btn-primary btn-large" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Test'}
        </button>
      </div>
    </div>
  );
}

export default TestTaking;

