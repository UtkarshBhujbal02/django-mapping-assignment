import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Drawer({ isOpen, onClose, title, children, onSave, saving }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', justifyContent: 'flex-end' }}>
      <div 
        style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)' }} 
        onClick={onClose} 
      />
      
      <div 
        style={{ 
          position: 'relative', 
          width: '400px', 
          backgroundColor: 'var(--color-bg-surface)', 
          borderLeft: '1px solid var(--color-border)', 
          display: 'flex', 
          flexDirection: 'column',
          animation: 'slideLeft 200ms ease-out'
        }}
      >
        <div className="flex items-center justify-between" style={{ padding: '16px 24px', borderBottom: '1px solid var(--color-border)' }}>
          <h2 className="text-body" style={{ fontWeight: 600 }}>{title}</h2>
          <button className="btn-icon" onClick={onClose}><X size={16} /></button>
        </div>
        
        <div style={{ flexGrow: 1, padding: '24px', overflowY: 'auto' }}>
          {children}
        </div>
        
        <div className="flex items-center justify-end" style={{ padding: '16px 24px', borderTop: '1px solid var(--color-border)', gap: '12px', position: 'sticky', bottom: 0, backgroundColor: 'var(--color-bg-surface)' }}>
          <button className="btn-ghost" onClick={onClose} disabled={saving}>Cancel</button>
          <button className="btn-primary" onClick={onSave} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
        </div>
      </div>
    </div>
  );
}
