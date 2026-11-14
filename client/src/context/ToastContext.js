import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  FiCheckCircle,
  FiAlertCircle,
  FiInfo,
  FiAlertTriangle,
  FiX,
} from 'react-icons/fi';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((toast) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    const newToast = {
      id,
      type: toast.type || 'info', // 'success', 'error', 'info', 'warning'
      title: toast.title || '',
      message: toast.message || '',
      duration: toast.duration || 4000,
    };

    setToasts((prev) => [...prev, newToast]);

    if (newToast.duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, newToast.duration);
    }
  }, [removeToast]);

  const toast = {
    success: (message, title = 'Success') =>
      addToast({ type: 'success', message, title }),
    error: (message, title = 'Error') =>
      addToast({ type: 'error', message, title }),
    info: (message, title = 'Notice') =>
      addToast({ type: 'info', message, title }),
    warning: (message, title = 'Warning') =>
      addToast({ type: 'warning', message, title }),
  };

  return (
    <ToastContext.Provider value={{ toast, addToast, removeToast }}>
      {children}

      {/* Floating Toast Container */}
      <div
        className="fixed top-20 right-4 sm:right-6 z-[9999] flex flex-col space-y-3 max-w-sm w-full pointer-events-none"
        aria-live="polite"
        role="status"
      >
        {toasts.map((t) => {
          let borderClass = 'border-blue-200 bg-white text-slate-800';
          let icon = <FiInfo className="w-5 h-5 text-blue-600 flex-shrink-0" />;

          if (t.type === 'success') {
            borderClass = 'border-emerald-200 bg-white text-slate-800';
            icon = <FiCheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />;
          } else if (t.type === 'error') {
            borderClass = 'border-red-200 bg-white text-slate-800';
            icon = <FiAlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />;
          } else if (t.type === 'warning') {
            borderClass = 'border-amber-200 bg-white text-slate-800';
            icon = <FiAlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />;
          }

          return (
            <div
              key={t.id}
              className={`pointer-events-auto p-4 rounded-2xl border shadow-xl flex items-start space-x-3 animate-slide-in transition-all ${borderClass}`}
            >
              <div className="mt-0.5">{icon}</div>
              <div className="flex-1 min-w-0">
                {t.title && (
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-0.5">
                    {t.title}
                  </h4>
                )}
                <p className="text-xs text-slate-600 leading-relaxed break-words">
                  {t.message}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeToast(t.id)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg transition"
                aria-label="Dismiss notification"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
