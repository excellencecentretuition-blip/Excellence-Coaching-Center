import React from 'react';
import './ChemistryPaperTypeSelector.css';

function ChemistryPaperTypeSelector({ onSelectPaperType }) {
  return (
    <div className="chemistry-paper-type-selector">
      <div className="selector-container">
        <h2>Select Paper Type</h2>
        <p className="subtitle">Choose which paper you want to practice</p>
        
        <div className="paper-type-grid">
          {/* Paper 1 - Past Papers */}
          <div 
            className="paper-type-card past-paper"
            onClick={() => onSelectPaperType('p1-past')}
          >
            <div className="paper-icon">📄</div>
            <h3>Paper 1 (MCQ)</h3>
            <p className="paper-description">Multiple Choice Questions</p>
            <p className="paper-info">Past Papers • 40 Questions</p>
            <span className="paper-badge">Past Papers</span>
          </div>

          {/* Topical P1 */}
          <div 
            className="paper-type-card topical-paper"
            onClick={() => onSelectPaperType('p1-topical')}
          >
            <div className="paper-icon">📚</div>
            <h3>Topical P1</h3>
            <p className="paper-description">Topic-Based MCQ</p>
            <p className="paper-info">40 Questions • Topic Practice</p>
            <span className="paper-badge topical">Topical</span>
          </div>

          {/* Paper 2 - Past Papers */}
          <div 
            className="paper-type-card past-paper"
            onClick={() => onSelectPaperType('p2-past')}
          >
            <div className="paper-icon">📝</div>
            <h3>Paper 2 (Theory)</h3>
            <p className="paper-description">Theory & Structured Questions</p>
            <p className="paper-info">Past Papers • Structured Format</p>
            <span className="paper-badge">Past Papers</span>
          </div>

          {/* Topical P2 */}
          <div 
            className="paper-type-card topical-paper"
            onClick={() => onSelectPaperType('p2-topical')}
          >
            <div className="paper-icon">📚</div>
            <h3>Topical P2</h3>
            <p className="paper-description">Topic-Based Theory</p>
            <p className="paper-info">Structured Questions • Topic Practice</p>
            <span className="paper-badge topical">Topical</span>
          </div>

          {/* Paper 4 - Past Papers */}
          <div 
            className="paper-type-card past-paper"
            onClick={() => onSelectPaperType('p4-past')}
          >
            <div className="paper-icon">🔬</div>
            <h3>Paper 4 (Alternative to Practical)</h3>
            <p className="paper-description">Practical-Based Questions</p>
            <p className="paper-info">Past Papers • No Lab Required</p>
            <span className="paper-badge">Past Papers</span>
          </div>

          {/* Topical P4 */}
          <div 
            className="paper-type-card topical-paper"
            onClick={() => onSelectPaperType('p4-topical')}
          >
            <div className="paper-icon">📚</div>
            <h3>Topical P4</h3>
            <p className="paper-description">Topic-Based Practical</p>
            <p className="paper-info">Practical Questions • Topic Practice</p>
            <span className="paper-badge topical">Topical</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChemistryPaperTypeSelector;








