import React from 'react';

export default function Badge({ children, type = 'default' }) {
  let bg = 'var(--color-tag-bg)';
  let color = 'var(--color-tag-text)';
  
  if (type === 'primary') {
    bg = 'var(--color-accent-subtle)';
    color = 'var(--color-accent)';
  } else if (type === 'success') {
    bg = 'var(--color-success-subtle)';
    color = 'var(--color-success)';
  }
  
  return (
    <span style={{
      backgroundColor: bg,
      color: color,
      padding: '2px 7px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: '500',
      display: 'inline-block'
    }}>
      {children}
    </span>
  );
}
