/**
 * Inactivity Tracker - Automatically logs out user after inactivity
 */

let inactivityTimer = null;
let warningTimer = null;
let logoutCallback = null;
let inactivityDuration = 3 * 60 * 1000; // 3 minutes in milliseconds
let warningDuration = 30 * 1000; // Show warning 30 seconds before logout

/**
 * Initialize inactivity tracking
 * @param {Function} onLogout - Callback to execute when logout is needed
 * @param {Number} minutes - Minutes of inactivity before logout (default: 3)
 */
export const initInactivityTracking = (onLogout, minutes = 3) => {
  if (!onLogout) {
    console.warn('No logout callback provided for inactivity tracking');
    return;
  }

  logoutCallback = onLogout;
  inactivityDuration = minutes * 60 * 1000;

  // Clear any existing timers
  clearInactivityTracking();

  // Set up event listeners for user activity
  const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
  events.forEach(event => {
    document.addEventListener(event, resetInactivityTimer, true);
  });

  // Start the timer
  startInactivityTimer();

  console.log(`Inactivity tracking initialized: ${minutes} minutes`);
};

/**
 * Reset the inactivity timer (called on user activity)
 */
const resetInactivityTimer = () => {
  // Clear existing timers
  if (inactivityTimer) {
    clearTimeout(inactivityTimer);
  }
  if (warningTimer) {
    clearTimeout(warningTimer);
  }

  // Start fresh timers
  startInactivityTimer();
};

/**
 * Start the inactivity timer
 */
const startInactivityTimer = () => {
  // Clear warning first if it exists
  const warningElement = document.getElementById('inactivity-warning');
  if (warningElement) {
    warningElement.remove();
  }

  // Set warning timer (30 seconds before logout)
  warningTimer = setTimeout(() => {
    showWarning();
  }, inactivityDuration - warningDuration);

  // Set logout timer
  inactivityTimer = setTimeout(() => {
    if (logoutCallback) {
      console.log('Auto-logout due to inactivity');
      logoutCallback();
    }
  }, inactivityDuration);
};

/**
 * Show warning message to user
 */
const showWarning = () => {
  // Remove existing warning if any
  const existingWarning = document.getElementById('inactivity-warning');
  if (existingWarning) {
    existingWarning.remove();
  }

  // Create warning element
  const warning = document.createElement('div');
  warning.id = 'inactivity-warning';
  warning.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: white;
    padding: 20px 30px;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    font-size: 16px;
    font-weight: 600;
    max-width: 350px;
    animation: slideIn 0.3s ease-out;
    cursor: pointer;
  `;
  
  warning.innerHTML = `
    <div style="display: flex; align-items: center; gap: 12px;">
      <span style="font-size: 24px;">⏰</span>
      <div>
        <div style="font-weight: 700; margin-bottom: 4px;">Session Expiring Soon!</div>
        <div style="font-size: 14px; opacity: 0.95;">You will be logged out in 30 seconds due to inactivity. Click anywhere to continue.</div>
      </div>
    </div>
  `;

  // Add animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);

  // Add click handler to dismiss and reset
  warning.addEventListener('click', () => {
    resetInactivityTimer();
    warning.remove();
  });

  document.body.appendChild(warning);

  // Auto-remove warning after logout timer expires
  setTimeout(() => {
    if (warning.parentNode) {
      warning.remove();
    }
  }, warningDuration);
};

/**
 * Clear inactivity tracking (on logout, etc.)
 */
export const clearInactivityTracking = () => {
  if (inactivityTimer) {
    clearTimeout(inactivityTimer);
    inactivityTimer = null;
  }
  if (warningTimer) {
    clearTimeout(warningTimer);
    warningTimer = null;
  }

  // Remove event listeners
  const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
  events.forEach(event => {
    document.removeEventListener(event, resetInactivityTimer, true);
  });

  // Remove warning if exists
  const warningElement = document.getElementById('inactivity-warning');
  if (warningElement) {
    warningElement.remove();
  }
};

/**
 * Manually reset the inactivity timer (useful for active operations)
 */
export const resetInactivity = () => {
  resetInactivityTimer();
};








