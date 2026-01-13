import React from 'react';
import './PhysicsPaperTypeSelector.css';

function PhysicsPaperTypeSelector({ onSelectPaperType }) {
  return (
    <div className="physics-paper-type-selector">
      <div className="selector-container">
        <h2>Select Paper Type</h2>
        <p className="subtitle">Choose which paper you want to practice</p>
        
        <div className="paper-type-grid">
          <div 
            className="paper-type-card"
            onClick={() => onSelectPaperType(1)}
          >
            <div className="paper-icon">📄</div>
            <h3>Paper 1</h3>
            <p className="paper-description">Multiple Choice Questions (MCQ)</p>
            <p className="paper-info">40 Questions • 1 hour 30 minutes</p>
          </div>

          <div 
            className="paper-type-card"
            onClick={() => onSelectPaperType(2)}
          >
            <div className="paper-icon">📝</div>
            <h3>Paper 2</h3>
            <p className="paper-description">Theory Paper</p>
            <p className="paper-info">Structured Questions • 1 hour 45 minutes</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PhysicsPaperTypeSelector;








