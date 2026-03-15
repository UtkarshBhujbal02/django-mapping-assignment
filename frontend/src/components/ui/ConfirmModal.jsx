import React from 'react';

export default function ConfirmModal({ isOpen, onClose, onConfirm, itemName, loading }) {
  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1050, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div 
        style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)' }} 
        onClick={onClose} 
      />
      
      <div 
        style={{ 
          position: 'relative', 
          width: '100%', 
          maxWidth: '400px', 
          backgroundColor: 'var(--color-bg-surface)', 
          border: '1px solid var(--color-border)', 
          borderRadius: '8px', 
          padding: '24px',
          animation: 'fadeIn 150ms ease-out'
        }}
      >
        <h3 className="text-body" style={{ fontWeight: 600, fontSize: '15px', marginBottom: '8px' }}>Confirm Deletion</h3>
        <p className="text-meta" style={{ marginBottom: '24px' }}>
          Are you sure you want to delete "{itemName}"? This action cannot be undone.
        </p>
        
        <div className="flex items-center justify-end" style={{ gap: '12px' }}>
          <button className="btn-ghost" onClick={onClose} disabled={loading}>Cancel</button>
          <button className="btn-danger" onClick={onConfirm} disabled={loading}>{loading ? 'Deleting...' : 'Delete'}</button>
        </div>
      </div>
    </div>
  );
}
