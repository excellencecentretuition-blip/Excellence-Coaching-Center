import React from 'react';

/**
 * Reusable placeholder component for features coming soon
 */
function PlaceholderView({ 
  title = 'Coming Soon',
  message,
  icon = '📚',
  onBack,
  backLabel = 'Back to Subjects',
  secondaryAction,
  secondaryLabel
}) {
  return (
    <div className="placeholder-view">
      <div className="placeholder-content">
        <div className="placeholder-icon">{icon}</div>
        <h2 className="placeholder-title">{title}</h2>
        {message && (
          <p className="placeholder-message">{message}</p>
        )}
        <div className="placeholder-actions">
          {secondaryAction && (
            <button
              className="btn btn-primary"
              onClick={secondaryAction}
              style={{ marginRight: '10px' }}
            >
              {secondaryLabel}
            </button>
          )}
          {onBack && (
            <button
              className="btn btn-secondary"
              onClick={onBack}
            >
              {backLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default PlaceholderView;

