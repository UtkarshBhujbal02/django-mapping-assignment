import React from 'react';

export default function PageHeader({ title, action }) {
  return (
    <header className="flex items-center justify-between" style={{
      height: '48px',
      padding: '0 24px',
      borderBottom: '1px solid var(--color-border)',
      backgroundColor: 'var(--color-bg-base)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <h1 className="text-page-title">{title}</h1>
      {action && <div>{action}</div>}
    </header>
  );
}
