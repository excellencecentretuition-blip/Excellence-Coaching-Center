import React from 'react';
import './Results.css';

function Results({ results, onRetake }) {
    const [expandedQuestions, setExpandedQuestions] = React.useState({});
    const totalQuestions = results.total || 40;

    const toggleExpand = (questionNum) => {
        setExpandedQuestions(prev => ({
            ...prev,
            [questionNum]: !prev[questionNum]
        }));
    };

    const getScoreClass = () => {
        const percentage = results.percentage;
        if (percentage >= 80) return 'score-excellent';
        if (percentage >= 60) return 'score-good';
        return 'score-poor';
    };

    const getScoreMessage = () => {
        const percentage = results.percentage;
        if (percentage >= 80) return 'Excellent Work! 🌟';
        if (percentage >= 60) return 'Good Job! 👍';
        return 'Keep Practicing! 💪';
    };

    return (
        <div className="inline-results-section">
            <div className="results-header">
                <h3>📊 Your Results</h3>
                <button className="btn btn-warning" onClick={onRetake}>
                    🔄 Retake Test
                </button>
            </div>
            
            <div className="score-summary">
                <div className={`score-circle-inline ${getScoreClass()}`}>
                    <span>{results.correct}/{totalQuestions}</span>
                </div>
                <div className="score-info">
                    <h4>{getScoreMessage()}</h4>
                    <p>
                        You got {results.correct} correct, {results.incorrect} incorrect, 
                        and {results.unanswered} unanswered.
                    </p>
                </div>
            </div>
            
            <div className="detailed-results-inline">
                {Array.from({ length: totalQuestions }, (_, i) => i + 1).map(questionNum => {
                    const detail = results.details[questionNum];
                    if (!detail) {
                        return (
                            <div
                                key={questionNum}
                                className="question-review-inline unanswered"
                            >
                                <div className="question-header-inline">
                                    <span className="question-number-inline">Q{questionNum}</span>
                                    <span className="user-answer-display-inline">
                                        No data
                                    </span>
                                </div>
                            </div>
                        );
                    }

                    const isExpanded = expandedQuestions[questionNum];
                    const explanationData = detail.explanation;
                    const explanation =
                        typeof explanationData === 'string'
                            ? {
                                  explanation: explanationData,
                                  details: '',
                                  keyConcepts: [],
                                  studyTip: '',
                                  solutionMethod: ''
                              }
                            : {
                                  explanation: explanationData?.explanation || '',
                                  details: explanationData?.details || '',
                                  keyConcepts: Array.isArray(explanationData?.keyConcepts)
                                      ? explanationData.keyConcepts
                                      : [],
                                  studyTip: explanationData?.studyTip || '',
                                  solutionMethod: explanationData?.solutionMethod || ''
                              };
                    const userAnswerDisplay = detail.userAnswer || 'Not answered';
                    const correctAnswerDisplay = detail.correctAnswer || '-';
                    
                    return (
                        <div 
                            key={questionNum} 
                            className={`question-review-inline ${detail.status}`}
                        >
                            <div 
                                className="question-header-inline"
                                onClick={() => toggleExpand(questionNum)}
                            >
                                <span className="question-number-inline">Q{questionNum}</span>
                                <span className="user-answer-display-inline">
                                    Your: {userAnswerDisplay}
                                </span>
                                <span className="correct-answer-display-inline">
                                    Correct: {correctAnswerDisplay}
                                </span>
                                <span className={`status-badge-inline status-${detail.status}`}>
                                    {detail.status === 'correct' ? '✓' : 
                                     detail.status === 'incorrect' ? '✗' : '?'}
                                </span>
                                <span className="expand-icon-inline">
                                    {isExpanded ? '▲' : '▼'}
                                </span>
                            </div>
                            
                            {isExpanded && (
                                <div className="expandable-content-inline">
                                    <div className="explanation-details-inline">
                                        <h5>📚 Explanation:</h5>
                                        {explanation.explanation ? <p><strong>{explanation.explanation}</strong></p> : <p>No explanation available.</p>}
                                        {explanation.details && <p>{explanation.details}</p>}
                                    </div>
                                    
                                    <div className="key-concepts-inline">
                                        <h6>🔑 Key Concepts:</h6>
                                        <ul>
                                            {explanation.keyConcepts.length > 0 ? (
                                                explanation.keyConcepts.map((concept, idx) => (
                                                    <li key={idx}>{concept}</li>
                                                ))
                                            ) : (
                                                <li>No key concepts provided.</li>
                                            )}
                                        </ul>
                                    </div>
                                    
                                    <div className="study-tip-inline">
                                        <h6>💡 Study Tip:</h6>
                                        <p>{explanation.studyTip || 'No study tip provided.'}</p>
                                    </div>
                                    
                                    <div className="solution-method-inline">
                                        <h6>🔧 How to Solve:</h6>
                                        <pre>{explanation.solutionMethod || 'No solution method provided.'}</pre>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Results;


