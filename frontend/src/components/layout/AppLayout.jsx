import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <div className="flex" style={{ minHeight: '100vh', width: '100vw' }}>
      <Sidebar />
      <main style={{ 
        flexGrow: 1, 
        marginLeft: '220px', 
        height: '100vh', 
        overflowY: 'auto',
        position: 'relative',
        backgroundColor: 'var(--color-bg-base)'
      }}>
        <Outlet />
      </main>
    </div>
  );
}
