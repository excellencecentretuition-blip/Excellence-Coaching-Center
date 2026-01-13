import React from 'react';

function PastPaperReview({
  paper,
  paperData,
  totalQuestions,
  userAnswers,
  onAnswerSelect,
  onClearAnswers,
  onSubmit,
  onBackToPapers,
}) {
  const questionPaperSrc = paper?.questionPaper || paperData?.questionPaper || '';
  const [loading, setLoading] = React.useState(!questionPaperSrc);
  const [leftWidth, setLeftWidth] = React.useState(65);
  const isDraggingRef = React.useRef(false);
  const [isDragging, setIsDragging] = React.useState(false);

  React.useEffect(() => {
    if (questionPaperSrc) {
      const timer = setTimeout(() => setLoading(false), 500);
      return () => clearTimeout(timer);
    }
    setLoading(false);
    return undefined;
  }, [questionPaperSrc]);

  React.useEffect(() => {
    const handleMouseMove = (event) => {
      if (!isDraggingRef.current) {
        return;
      }

      const container = document.querySelector('.side-by-side-container');
      if (!container) {
        return;
      }

      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const newWidth = (x / rect.width) * 100;

      if (newWidth >= 25 && newWidth <= 80) {
        setLeftWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      setIsDragging(false);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    if (isDragging) {
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const handleMouseDown = (event) => {
    event.preventDefault();
    isDraggingRef.current = true;
    setIsDragging(true);
  };

  if (loading) {
    return (
      <div className="paper-review">
        <div className="loading">
          <div className="spinner" />
          <p>Loading paper and marking scheme...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="paper-review">
      <div className="side-by-side-container">
        <div
          className="resizable-panel"
          id="paper-panel"
          style={{ flexBasis: `${leftWidth}%` }}
        >
          <div className="pdf-section">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '15px',
              }}
            >
              <h3 style={{ margin: 0 }}>📄 Question Paper</h3>
              <button
                className="btn btn-secondary"
                onClick={onBackToPapers}
                style={{ padding: '8px 16px', fontSize: '0.9rem' }}
              >
                Back to Papers
              </button>
            </div>

            {questionPaperSrc ? (
              <div className="pdf-viewer">
                <iframe
                  src={questionPaperSrc}
                  width="100%"
                  height="800px"
                  frameBorder="0"
                  title="Question Paper"
                  onError={(error) => {
                    console.error('PDF failed to load:', questionPaperSrc);
                    console.error('Error details:', error);
                  }}
                />
              </div>
            ) : (
              <div className="loading">
                <p>Question paper not available.</p>
              </div>
            )}
          </div>
        </div>

        <div className="resizer" onMouseDown={handleMouseDown} />

        <div
          className="resizable-panel"
          id="answer-panel"
          style={{ flexBasis: `${100 - leftWidth}%` }}
        >
          <div className="answer-section">
            <h3 style={{ marginBottom: '10px' }}>📝 Answer Sheet</h3>
            <p>
              Select your answers for all {totalQuestions} questions:
            </p>

            <div className="answer-grid">
              {Array.from({ length: totalQuestions }, (_, i) => i + 1).map((questionNum) => (
                <div key={questionNum} className="answer-input">
                  <label>Q{questionNum}:</label>
                  <div className="answer-options">
                    {['A', 'B', 'C', 'D'].map((option) => (
                      <div
                        key={option}
                        className={`answer-option ${
                          userAnswers?.[questionNum] === option ? 'selected' : ''
                        }`}
                        onClick={() => onAnswerSelect(questionNum, option)}
                      >
                        {option}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="submit-section">
              <button className="btn" onClick={onSubmit}>
                ✅ Submit Answers
              </button>
              <button className="btn btn-warning" onClick={onClearAnswers}>
                🗑️ Clear All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PastPaperReview;

