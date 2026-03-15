import React, { createContext, useContext, useState, useCallback } from 'react';
import { X } from 'lucide-react';

const ToastContext = createContext(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx.toast;
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random().toString();
    setToasts((prev) => {
      const newToasts = [...prev, { id, message, type }];
      // Stack max 3 visible
      return newToasts.slice(-3);
    });
    
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = {
    success: (msg) => addToast(msg, 'success'),
    error: (msg) => addToast(msg, 'error'),
    info: (msg) => addToast(msg, 'info'),
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div 
        style={{ 
          position: 'fixed', 
          bottom: '16px', 
          right: '16px', 
          zIndex: 9999, 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '8px' 
        }}
      >
        {toasts.map((t) => {
          let borderColor = 'var(--color-accent)';
          if (t.type === 'success') borderColor = 'var(--color-success)';
          if (t.type === 'error') borderColor = 'var(--color-error)';
          
          return (
            <div
              key={t.id}
              style={{
                minWidth: '280px',
                backgroundColor: 'var(--color-bg-elevated)',
                border: '1px solid var(--color-border)',
                borderLeft: `3px solid ${borderColor}`,
                borderRadius: '6px',
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                opacity: 1,
                transition: 'opacity 200ms ease',
              }}
            >
              <span className="text-body" style={{ flexGrow: 1, marginRight: '12px' }}>
                {t.message}
              </span>
              <button className="btn-icon" onClick={() => removeToast(t.id)}>
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
