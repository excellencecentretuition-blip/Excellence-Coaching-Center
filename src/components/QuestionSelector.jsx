import React, { useState, useEffect } from 'react';
import TopicalPaperProcessor from '../utils/TopicalPaperProcessor';
import './QuestionSelector.css';

function QuestionSelector({ subjectCode, subjectName, onQuestionsSelected, onClose }) {
  const [availablePapers, setAvailablePapers] = useState([]);
  const [selectedPaper, setSelectedPaper] = useState(null);
  const [paperQuestions, setPaperQuestions] = useState([]);
  const [selectedQuestions, setSelectedQuestions] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const topicalProcessor = new TopicalPaperProcessor();

  useEffect(() => {
    loadAvailablePapers();
  }, [subjectCode]);

  const loadAvailablePapers = async () => {
    setLoading(true);
    setError('');
    try {
      // Load topical index for this subject
      const subjectSlug = getSubjectSlug(subjectCode);
      const indexPath = `/topical/${subjectSlug}/topics-overview.json`;
      
      try {
        const response = await fetch(indexPath);
        if (response.ok) {
          const index = await response.json();
          setAvailablePapers(index.papers || []);
        } else {
          // Try alternative paths
          const altPaths = [
            `/topical/${subjectSlug}-p1/topics-overview.json`,
            `/topical/${subjectSlug}-p2/topics-overview.json`,
          ];
          
          for (const path of altPaths) {
            const altResponse = await fetch(path);
            if (altResponse.ok) {
              const index = await altResponse.json();
              setAvailablePapers(index.papers || []);
              break;
            }
          }
        }
      } catch (err) {
        console.warn('Could not load topical index:', err);
        setAvailablePapers([]);
      }
    } catch (err) {
      setError(err.message || 'Failed to load papers');
    } finally {
      setLoading(false);
    }
  };

  const getSubjectSlug = (code) => {
    const slugMap = {
      '2059': 'pakistan-studies-2059-p1',
      '5070': 'chemistry-5070-p1',
      '0620': 'chemistry-0620-p1',
      '5090': 'biology-5090-p1',
      '0610': 'biology-0610-p1',
    };
    return slugMap[code] || `subject-${code}`;
  };

  const loadPaperQuestions = async (paper) => {
    setLoading(true);
    setError('');
    setSelectedPaper(paper);
    setSelectedQuestions(new Set());
    
    try {
      // Try loading from filePath first, then by ID
      let paperData = null;
      
      if (paper.filePath) {
        try {
          const response = await fetch(paper.filePath);
          if (response.ok) {
            paperData = await response.json();
          }
        } catch (err) {
          console.warn('Failed to load from filePath:', err);
        }
      }
      
      // If filePath failed, try loading by ID
      if (!paperData && paper.id) {
        try {
          paperData = await topicalProcessor.loadTopicalPaper(paper.id);
        } catch (err) {
          console.warn('Failed to load by ID:', err);
        }
      }
      
      if (paperData && paperData.questions) {
        // Format questions for selection
        const formatted = paperData.questions.map((q, index) => ({
          id: `${paper.id}-q${q.questionNumber || index + 1}`,
          number: q.questionNumber || index + 1,
          type: paperData.questionType || q.questionType || (q.modelAnswer ? 'theory' : 'mcq'),
          text: q.questionText || q.text || q.prompt || '',
          marks: q.marks || q.totalMarks || 1,
          options: q.options || {},
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          modelAnswer: q.modelAnswer,
          markingPoints: q.markingPoints || [],
          answerRows: q.answerRows || 6,
          source: paper.title || paper.id,
        }));
        
        setPaperQuestions(formatted);
      } else {
        setError('No questions found in this paper');
      }
    } catch (err) {
      setError(err.message || 'Failed to load paper questions');
      setPaperQuestions([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleQuestionSelection = (questionId) => {
    const newSelected = new Set(selectedQuestions);
    if (newSelected.has(questionId)) {
      newSelected.delete(questionId);
    } else {
      newSelected.add(questionId);
    }
    setSelectedQuestions(newSelected);
  };

  const selectAll = () => {
    setSelectedQuestions(new Set(paperQuestions.map(q => q.id)));
  };

  const deselectAll = () => {
    setSelectedQuestions(new Set());
  };

  const handleAddSelected = () => {
    const questionsToAdd = paperQuestions.filter(q => selectedQuestions.has(q.id));
    if (questionsToAdd.length > 0) {
      onQuestionsSelected(questionsToAdd);
      setSelectedQuestions(new Set());
      setSelectedPaper(null);
      setPaperQuestions([]);
    }
  };

  const filteredPapers = availablePapers.filter(paper =>
    paper.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    paper.id?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="question-selector-overlay">
      <div className="question-selector-modal">
        <div className="selector-header">
          <h2>Select Questions from {subjectName} ({subjectCode})</h2>
          <button className="btn-close" onClick={onClose}>×</button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="selector-content">
          {!selectedPaper ? (
            <div className="papers-list">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search papers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>

              {loading ? (
                <div className="loading">Loading papers...</div>
              ) : filteredPapers.length === 0 ? (
                <div className="empty-state">
                  <p>No topical papers available for this subject.</p>
                  <p className="empty-subtext">You can still add questions manually.</p>
                </div>
              ) : (
                <div className="papers-grid">
                  {filteredPapers.map(paper => (
                    <div
                      key={paper.id}
                      className="paper-card"
                      onClick={() => loadPaperQuestions(paper)}
                    >
                      <h3>{paper.title}</h3>
                      <p className="paper-type">{paper.questionType || 'Mixed'}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="questions-view">
              <div className="view-header">
                <button className="btn-back" onClick={() => {
                  setSelectedPaper(null);
                  setPaperQuestions([]);
                  setSelectedQuestions(new Set());
                }}>
                  ← Back to Papers
                </button>
                <h3>{selectedPaper.title}</h3>
                <div className="selection-actions">
                  <button className="btn-link" onClick={selectAll}>Select All</button>
                  <span>|</span>
                  <button className="btn-link" onClick={deselectAll}>Deselect All</button>
                </div>
              </div>

              {loading ? (
                <div className="loading">Loading questions...</div>
              ) : (
                <>
                  <div className="questions-list">
                    {paperQuestions.map(question => (
                      <div
                        key={question.id}
                        className={`question-item ${selectedQuestions.has(question.id) ? 'selected' : ''}`}
                        onClick={() => toggleQuestionSelection(question.id)}
                      >
                        <div className="question-checkbox">
                          <input
                            type="checkbox"
                            checked={selectedQuestions.has(question.id)}
                            onChange={() => toggleQuestionSelection(question.id)}
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>
                        <div className="question-preview">
                          <div className="question-header-preview">
                            <span className="question-number-preview">Q{question.number}</span>
                            <span className="question-type-preview">{question.type.toUpperCase()}</span>
                            <span className="question-marks-preview">{question.marks} marks</span>
                          </div>
                          <div className="question-text-preview">
                            {question.text.substring(0, 150)}
                            {question.text.length > 150 ? '...' : ''}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {selectedQuestions.size > 0 && (
                    <div className="add-selected-footer">
                      <div className="selected-count">
                        {selectedQuestions.size} question{selectedQuestions.size !== 1 ? 's' : ''} selected
                      </div>
                      <button className="btn-primary" onClick={handleAddSelected}>
                        Add Selected Questions
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuestionSelector;

