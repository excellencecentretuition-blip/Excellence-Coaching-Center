import React from 'react';
import './SelectionWrapper.css';

/**
 * Reusable wrapper component for selection views
 * Reduces duplication across physics-paper-type, chemistry-paper-type, english-welcome, and selector views
 */
function SelectionWrapper({ 
  children, 
  selectedSubject, 
  onBack, 
  backLabel = '← Back to Subjects',
  showSubjectTitle = true,
  className = '',
  contentClassName = ''
}) {
  return (
    <div className={`selection-wrapper ${className}`}>
      <div className="selection-header">
        <button
          className="btn btn-secondary"
          onClick={onBack}
          style={{ marginBottom: '8px', padding: '8px 16px', fontSize: '0.9rem' }}
        >
          {backLabel}
        </button>
        {showSubjectTitle && selectedSubject && (
          <h3 style={{ margin: '5px 0 0 0', color: '#2d3748', fontSize: '1.1rem' }}>
            {selectedSubject.subject_code} - {selectedSubject.subject_name}
          </h3>
        )}
      </div>
      <div className={`selection-content ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
}

export default SelectionWrapper;

