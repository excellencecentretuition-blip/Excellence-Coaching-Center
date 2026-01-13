import React, { useState, useEffect } from 'react';
import './EnglishReading.css';

function EnglishReading({ passageData, onComplete, mode = 'practice', questionStyle = 'step-by-step' }) {
  const { passage, mode: appMode, questionStyle: appQuestionStyle } = passageData;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [questions, setQuestions] = useState([]);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    const loadQuestions = async () => {
      if (passage && passage.questions && passage.questions.length > 0) {
        setQuestions(passage.questions);
      } else if (passage && passage.id) {
        // Try to load questions from passages-database.json
        try {
          const response = await fetch('/passages-database.json');
          if (response.ok) {
            const data = await response.json();
            const fullPassage = data.passages?.find(p => p.id === passage.id);
            if (fullPassage && fullPassage.questions && fullPassage.questions.length > 0) {
              setQuestions(fullPassage.questions);
            } else {
              setQuestions(generateBasicQuestions(passage));
            }
          } else {
            setQuestions(generateBasicQuestions(passage));
          }
        } catch (error) {
          console.error('Error loading questions:', error);
          setQuestions(generateBasicQuestions(passage));
        }
      } else {
        setQuestions(generateBasicQuestions(passage));
      }
    };
    
    loadQuestions();
  }, [passage]);

  const generateBasicQuestions = (pass) => {
    // Simplified question generation - in full version, this would use the complex extraction logic
    if (!pass || !pass.content) return [];
    
    return [
      {
        partLabel: '1(a)',
        type: 'explicit',
        question: 'From paragraph 1, give one reason why the writer did something.',
        marks: 1,
        answer: 'To take part in the event / To participate',
        acceptableAnswers: ['to take part', 'to participate', 'to join', 'to be involved'],
        markingCriteria: '1 mark for identifying a reason from paragraph 1.',
        explanation: 'Look for purpose or reason statements in the first paragraph.'
      },
      {
        partLabel: '1(b)',
        type: 'explicit',
        question: 'Identify two details from the text.',
        marks: 2,
        answer: 'Any two specific details from the passage.',
        acceptableAnswers: ['detail 1', 'detail 2'],
        markingCriteria: '1 mark for each correct detail (maximum 2 marks).',
        explanation: 'Look for specific facts or details mentioned in the text.'
      }
    ];
  };

  const handleAnswerChange = (questionId, answer) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    onComplete({
      passage,
      questions,
      userAnswers,
      timeSpent,
      mode: appMode || mode,
      questionStyle: appQuestionStyle || questionStyle
    });
  };

  const progress = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0;
  const currentQuestion = questions[currentQuestionIndex];
  const canSubmit = Object.keys(userAnswers).length > 0;

  if (questions.length === 0) {
    return (
      <div className="english-reading">
        <div className="loading">Loading questions...</div>
      </div>
    );
  }

  return (
    <div className="english-reading">
      <div className="reading-header">
        <h2>{passage.title || 'Reading Passage'}</h2>
        <div className="progress-info">
          <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>

      <div className="reading-content">
        <div className="text-container">
          <h3>Reading Passage</h3>
          <div className="reading-text">
            {passage.content || 'No content available'}
          </div>
        </div>

        <div className="questions-container">
          <div className="question-display">
            {appQuestionStyle === 'all-at-once' ? (
              // Show all questions at once
              <div className="all-questions">
                {questions.map((q, idx) => (
                  <div key={q.partLabel || idx} className="question-item">
                    <h4>{q.partLabel || `Question ${idx + 1}`}: {q.question}</h4>
                    <p className="marks">({q.marks} mark{q.marks !== 1 ? 's' : ''})</p>
                    <textarea
                      id={`answer-${q.partLabel || idx}`}
                      name={`answer-${q.partLabel || idx}`}
                      autoComplete="off"
                      className="answer-input"
                      value={userAnswers[q.partLabel] || ''}
                      onChange={(e) => handleAnswerChange(q.partLabel, e.target.value)}
                      placeholder="Type your answer here..."
                      rows={4}
                    />
                  </div>
                ))}
              </div>
            ) : (
              // Show one question at a time (step-by-step)
              currentQuestion && (
                <div className="question-item">
                  <h4>{currentQuestion.partLabel || `Question ${currentQuestionIndex + 1}`}</h4>
                  <p className="question-text">{currentQuestion.question}</p>
                  <p className="marks">({currentQuestion.marks} mark{currentQuestion.marks !== 1 ? 's' : ''})</p>
                  <textarea
                    id={`answer-${currentQuestion.partLabel || currentQuestionIndex}`}
                    name={`answer-${currentQuestion.partLabel || currentQuestionIndex}`}
                    autoComplete="off"
                    className="answer-input"
                    value={userAnswers[currentQuestion.partLabel] || ''}
                    onChange={(e) => handleAnswerChange(currentQuestion.partLabel, e.target.value)}
                    placeholder="Type your answer here..."
                    rows={6}
                  />
                </div>
              )
            )}
          </div>

          <div className="navigation">
            {appQuestionStyle === 'step-by-step' && (
              <>
                <button 
                  className="nav-btn" 
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                >
                  Previous
                </button>
                <button 
                  className="nav-btn" 
                  onClick={handleNext}
                  disabled={currentQuestionIndex === questions.length - 1}
                >
                  Next Question
                </button>
              </>
            )}
            <button 
              className="submit-btn" 
              onClick={handleSubmit}
              disabled={!canSubmit}
            >
              Submit Answers
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnglishReading;
