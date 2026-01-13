import React, { useMemo } from 'react';

function TopicalPaperReview({
  paperData,
  totalQuestions,
  userAnswers,
  onAnswerSelect,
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
          <p>Topical paper is unavailable right now. Please choose another paper.</p>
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
          <h3 style={{ margin: 0 }}>🧪 Topical Questions</h3>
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

        <div className="topical-question-list">
          {questions.map((question, index) => {
            const questionNumber = question.number || index + 1;
            const selectedAnswer = userAnswers?.[questionNumber];

            return (
              <div key={questionNumber} className="topical-question-card">
                <div className="topical-question-header">
                  <span className="topical-question-number">Q{questionNumber}</span>
                  {selectedAnswer && (
                    <span className="topical-selected-answer">
                      Selected: {selectedAnswer}
                    </span>
                  )}
                </div>
                <p className="topical-question-text" style={{ color: '#000000' }}>
                  {(question.text
                    || question.questionText
                    || question.prompt
                    || question.title
                    || '').trim() || 'Question text unavailable.'}
                </p>
                {(question.image || question.questionImage) && (
                  <div className="topical-question-image-wrapper">
                    <img
                      src={question.image || question.questionImage}
                      alt={`Question ${questionNumber}`}
                      className="topical-question-image"
                    />
                  </div>
                )}
                <div className="topical-options">
                  {Object.entries(question.options || {}).map(([optionKey, optionText]) => {
                    const optionLabel = optionKey.toUpperCase();
                    return (
                      <button
                        key={optionKey}
                        type="button"
                        className={`topical-option ${
                          selectedAnswer === optionLabel ? 'selected' : ''
                        }`}
                        onClick={() => onAnswerSelect(questionNumber, optionLabel)}
                      >
                        <span className="topical-option-label">{optionLabel}</span>
                        <span className="topical-option-text">{optionText}</span>
                      </button>
                    );
                  })}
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

export default TopicalPaperReview;

