import React, { useState, useEffect } from 'react';

function DateTimeDisplay() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format date
  const formatDate = (date) => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  // Format time
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: true 
    });
  };

  return (
    <div style={{
      textAlign: 'right',
      color: 'white',
      fontSize: '0.9rem',
      lineHeight: '1.6'
    }}>
      <div style={{ 
        fontWeight: 500,
        marginBottom: '4px',
        opacity: 0.95
      }}>
        {formatDate(currentTime)}
      </div>
      <div style={{ 
        fontSize: '1.1rem',
        fontWeight: 600,
        fontFamily: 'monospace',
        letterSpacing: '1px'
      }}>
        {formatTime(currentTime)}
      </div>
    </div>
  );
}

export default DateTimeDisplay;








