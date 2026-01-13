/**
 * Toast notification manager
 * Provides a simple API to show toast notifications throughout the app
 */

let toastContainer = null;
let toastId = 0;

export const initToastContainer = () => {
  if (typeof document !== 'undefined' && !toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 10000; display: flex; flex-direction: column; gap: 10px;';
    document.body.appendChild(toastContainer);
  }
};

export const showToast = (message, type = 'info', duration = 3000) => {
  if (typeof document === 'undefined') {
    // Fallback to alert if not in browser
    alert(message);
    return;
  }

  initToastContainer();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.style.cssText = `
    min-width: 300px;
    max-width: 500px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    animation: slideIn 0.3s ease-out;
    border-left: 4px solid ${getColorForType(type)};
  `;

  const content = document.createElement('div');
  content.style.cssText = 'display: flex; align-items: center; justify-content: space-between; padding: 16px 20px;';

  const messageEl = document.createElement('span');
  messageEl.textContent = message;
  messageEl.style.cssText = 'flex: 1; color: #2d3748; font-size: 0.95rem;';

  const closeBtn = document.createElement('button');
  closeBtn.textContent = '×';
  closeBtn.style.cssText = `
    background: none;
    border: none;
    font-size: 24px;
    color: #718096;
    cursor: pointer;
    padding: 0;
    margin-left: 15px;
    line-height: 1;
    transition: color 0.2s;
  `;
  closeBtn.onmouseover = () => closeBtn.style.color = '#2d3748';
  closeBtn.onmouseout = () => closeBtn.style.color = '#718096';

  const removeToast = () => {
    toast.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  };

  closeBtn.onclick = removeToast;

  content.appendChild(messageEl);
  content.appendChild(closeBtn);
  toast.appendChild(content);
  toastContainer.appendChild(toast);

  if (duration > 0) {
    setTimeout(removeToast, duration);
  }

  return toast;
};

const getColorForType = (type) => {
  const colors = {
    info: '#3498db',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444'
  };
  return colors[type] || colors.info;
};

// Add CSS animations if not already present
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
  `;
  if (!document.getElementById('toast-animations')) {
    style.id = 'toast-animations';
    document.head.appendChild(style);
  }
}

// Convenience functions
export const toast = {
  info: (message, duration) => showToast(message, 'info', duration),
  success: (message, duration) => showToast(message, 'success', duration),
  warning: (message, duration) => showToast(message, 'warning', duration),
  error: (message, duration) => showToast(message, 'error', duration),
};

