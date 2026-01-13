import React, { useState, useEffect } from 'react';
import './PaperSelector.css';

function TopicalPaperSelector({ papers = [], isLoading = false, onSelectPaper, onBack }) {
  const [selectedPaper, setSelectedPaper] = useState('');

  useEffect(() => {
    setSelectedPaper('');
  }, [papers]);

  const handleGenerate = () => {
    if (selectedPaper) {
      const paper = papers.find((p) => (p.id || p.paperId) === selectedPaper);
      if (paper) {
        const paperId = paper.paperId || paper.id;
        onSelectPaper(paperId);
      } else {
        onSelectPaper(selectedPaper);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="paper-selector">
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div className="spinner" style={{ margin: '0 auto' }}></div>
          <p>Loading topical papers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="paper-selector">
      {onBack && (
        <button
          className="btn btn-secondary"
          onClick={onBack}
          style={{ marginBottom: '1rem' }}
        >
          ← Back to Paper Types
        </button>
      )}
      <h1 className="page-title">📚 Topical Paper Selection</h1>
      <div className="paper-selection-form">
        <label htmlFor="topical-paper-dropdown">Select Topical Paper</label>
        <select
          id="topical-paper-dropdown"
          name="topical-paper"
          autoComplete="off"
          className="paper-dropdown"
          value={selectedPaper}
          onChange={(e) => setSelectedPaper(e.target.value)}
        >
          <option value="">Select a topical paper...</option>
          {papers.map((paper) => {
            const paperValue = paper.id || paper.paperId;
            return (
              <option key={paperValue} value={paperValue}>
                {paper.title || paper.name || paper.topic || paper.paperId || paper.id}
              </option>
            );
          })}
        </select>
        {papers.length === 0 && (
          <p style={{ color: '#718096', marginTop: '1rem', textAlign: 'center' }}>
            No topical papers available yet. Please add JSON files to /public/topical/
          </p>
        )}
        <button
          className="btn btn-primary"
          disabled={!selectedPaper}
          onClick={handleGenerate}
        >
          Start Practice
        </button>
      </div>
    </div>
  );
}

export default TopicalPaperSelector;
