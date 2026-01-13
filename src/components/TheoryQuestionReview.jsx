import React, { useMemo } from 'react';

function TheoryQuestionReview({
  paperData,
  totalQuestions,
  userAnswers,
  onAnswerChange,
  onClearAnswers,
  onSubmit,
  onBackToPapers,
}) {
  const questions = useMemo(
    () => (Array.isArray(paperData?.questions) ? paperData.questions : []),
    [paperData],
  );

  if (!questions.length) {
    return (
      <div className="paper-review">
        <div className="loading">
          <p>Theory paper is unavailable right now. Please choose another paper.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="paper-review">
      <div className="pdf-section">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
          }}
        >
          <h3 style={{ margin: 0 }}>📝 Theory Questions</h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn" onClick={onSubmit}>
              ✅ Submit Answers
            </button>
            <button className="btn btn-warning" onClick={onClearAnswers}>
              🗑️ Clear All
            </button>
            <button
              className="btn btn-secondary"
              onClick={onBackToPapers}
              style={{ padding: '8px 16px', fontSize: '0.9rem' }}
            >
              Back to Papers
            </button>
          </div>
        </div>

        <div className="theory-question-list">
          {questions.map((question, index) => {
            const questionNumber = question.number || index + 1;
            const userAnswer = userAnswers?.[questionNumber] || '';
            const marks = question.marks || question.totalMarks || 'N/A';

            return (
              <div key={questionNumber} className="theory-question-card">
                <div className="theory-question-header">
                  <span className="theory-question-number" style={{ color: '#000000' }}>Q{questionNumber}</span>
                  <span className="theory-question-marks" style={{ color: '#000000' }}>({marks} marks)</span>
                </div>
                <div className="theory-question-text">
                  <p style={{ color: '#000000' }}>
                    {(question.text
                      || question.questionText
                      || question.prompt
                      || question.title
                      || '').trim() || 'Question text unavailable.'}
                  </p>
                </div>
                {(question.image || question.questionImage) && (
                  <div className="theory-question-image-wrapper">
                    <img
                      src={question.image || question.questionImage}
                      alt={`Question ${questionNumber}`}
                      className="theory-question-image"
                    />
                  </div>
                )}
                <div className="theory-answer-section">
                  <label htmlFor={`answer-${questionNumber}`} className="theory-answer-label" style={{ color: '#000000' }}>
                    Your Answer:
                  </label>
                  <textarea
                    id={`answer-${questionNumber}`}
                    className="theory-answer-textarea"
                    value={userAnswer}
                    onChange={(e) => onAnswerChange(questionNumber, e.target.value)}
                    placeholder="Write your answer here..."
                    rows={question.answerRows || 6}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontFamily: 'inherit',
                      resize: 'vertical',
                      minHeight: '120px',
                    }}
                  />
                  {userAnswer && (
                    <div className="theory-answer-count" style={{ marginTop: '8px', fontSize: '0.85rem', color: '#718096' }}>
                      {userAnswer.length} characters
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <button className="btn" onClick={onSubmit} style={{ marginRight: '10px' }}>
            ✅ Submit Answers
          </button>
          <button className="btn btn-warning" onClick={onClearAnswers}>
            🗑️ Clear All
          </button>
        </div>
      </div>
    </div>
  );
}

export default TheoryQuestionReview;

