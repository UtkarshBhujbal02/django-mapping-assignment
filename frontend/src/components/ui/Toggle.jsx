import React from 'react';

export default function Toggle({ isActive, onChange }) {
  return (
    <div
      onClick={() => onChange(!isActive)}
      style={{
        width: '32px',
        height: '18px',
        borderRadius: '9px',
        backgroundColor: isActive ? 'var(--color-accent)' : '#2A2A2D',
        position: 'relative',
        cursor: 'pointer',
        transition: 'background-color 150ms ease',
      }}
    >
      <div
        style={{
          width: '14px',
          height: '14px',
          borderRadius: '50%',
          backgroundColor: '#FFF',
          position: 'absolute',
          top: '2px',
          left: isActive ? '16px' : '2px',
          transition: 'left 150ms ease-out',
        }}
      />
    </div>
  );
}
