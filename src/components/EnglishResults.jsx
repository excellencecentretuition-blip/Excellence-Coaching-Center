import React from 'react';
import './EnglishResults.css';

function EnglishResults({ results, onRetry, onNewPassage, onBackToSubjects }) {
  if (!results) return null;

  const { passage, questions, userAnswers, timeSpent, scoreDetails } = results;
  
  // Debug log to help identify issues
  console.log('EnglishResults - results data:', {
    hasPassage: !!passage,
    questionsCount: questions?.length || 0,
    hasUserAnswers: !!userAnswers,
    timeSpent,
    scoreDetails: scoreDetails ? {
      hasQuestionResults: !!scoreDetails.questionResults,
      questionResultsCount: scoreDetails.questionResults?.length || 0,
      awardedMarks: scoreDetails.awardedMarks,
      totalMarks: scoreDetails.totalMarks,
      percentage: scoreDetails.percentage
    } : null
  });
  
  // Calculate total marks from questions if not provided in scoreDetails
  const totalMarks = scoreDetails?.totalMarks || questions.reduce((sum, q) => sum + (q.marks || 1), 0);
  const awardedMarks = scoreDetails?.awardedMarks || 0;
  const percentage = scoreDetails?.percentage || (totalMarks > 0 ? Math.round((awardedMarks / totalMarks) * 100) : 0);

  const getScoreText = () => {
    if (percentage >= 80) return 'Excellent work! 🎉';
    if (percentage >= 60) return 'Good job! 👍';
    if (percentage >= 40) return 'Keep practicing! 💪';
    return "Don't give up! 🌟";
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="english-results">
      <div className="results-content">
        <h2>Your Results</h2>
        
        <div className="score-display">
          <div className="score-circle">
            <span className="score-percentage">{percentage}%</span>
          </div>
          <p className="score-text">
            {getScoreText()} • {awardedMarks}/{totalMarks} marks
          </p>
          <p className="time-spent">Time: {formatTime(timeSpent)}</p>
        </div>

        <div className="passage-review-section">
          <h3>📖 Reading Passage (for Review)</h3>
          <div className="passage-review-container">
            <div className="passage-review-content">
              <h4>{passage.title || 'Reading Passage'}</h4>
              <p className="passage-review-text">{passage.content}</p>
            </div>
          </div>
        </div>

        <div className="detailed-results">
          <h3>Question Review</h3>
          <div className="question-review">
            {questions.map((question, index) => {
              const userAnswer = userAnswers[question.partLabel] || 'No answer provided';
              const questionResult = scoreDetails?.questionResults?.[index];
              const isCorrect = questionResult?.isCorrect || false;
              const qMarks = question.marks || 1;
              const qAwarded = questionResult?.score || 0;
              // Get correct answer from questionResult if available, otherwise from question
              const correctAnswer = questionResult?.correctAnswer || question.answer || 'Answer not available';

              return (
                <div key={question.partLabel || index} className={`question-result ${isCorrect ? 'correct' : 'incorrect'}`}>
                  <h5>
                    {question.partLabel ? `Part ${question.partLabel}` : `Question ${index + 1}`}: {question.type || 'Question'}
                  </h5>
                  <p><strong>Question:</strong> {question.question}</p>
                  <p><strong>Your Answer:</strong> <span className="user-answer">{userAnswer}</span></p>
                  <p><strong>Correct Answer:</strong> <span className="correct-answer">{correctAnswer}</span></p>
                  <p><strong>Marks:</strong> {qAwarded}/{qMarks}</p>
                  
                  {questionResult?.feedback && (
                    <p className="explanation">
                      {isCorrect ? '✅' : '❌'} <strong>Feedback:</strong> {questionResult.feedback}
                    </p>
                  )}
                  
                  {(questionResult?.markingCriteria || question.markingCriteria) && (
                    <p className="marking-criteria">
                      <strong>Marking Criteria:</strong> {questionResult?.markingCriteria || question.markingCriteria}
                    </p>
                  )}
                  
                  {(questionResult?.explanation || question.explanation) && (
                    <div className="examiner-explanation">
                      <p><strong>📝 Examiner Comment:</strong></p>
                      <p className="examiner-text">{questionResult?.explanation || question.explanation}</p>
                    </div>
                  )}
                  
                  {!questionResult && (
                    <p className="explanation" style={{ color: '#718096', fontStyle: 'italic' }}>
                      ⚠️ Result data not available for this question
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="action-buttons">
          <button className="action-btn" onClick={onRetry}>
            Try Again
          </button>
          <button className="action-btn" onClick={onNewPassage}>
            New Reading
          </button>
          <button className="action-btn" onClick={onBackToSubjects}>
            Back to Subjects
          </button>
        </div>
      </div>
    </div>
  );
}

export default EnglishResults;
