import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Box, BookOpen, Award, Link as LinkIcon } from 'lucide-react';

const NAV_GROUPS = [
  {
    label: 'OVERVIEW',
    items: [{ to: '/', icon: LayoutDashboard, label: 'Dashboard' }]
  },
  {
    label: 'MASTERS',
    items: [
      { to: '/vendors', icon: Users, label: 'Vendors' },
      { to: '/products', icon: Box, label: 'Products' },
      { to: '/courses', icon: BookOpen, label: 'Courses' },
      { to: '/certifications', icon: Award, label: 'Certifications' }
    ]
  },
  {
    label: 'MAPPINGS',
    items: [
      { to: '/mappings/vendor-product', icon: LinkIcon, label: 'Vendor → Product' },
      { to: '/mappings/product-course', icon: LinkIcon, label: 'Product → Course' },
      { to: '/mappings/course-certification', icon: LinkIcon, label: 'Course → Certifications' }
    ]
  }
];

export default function Sidebar() {
  return (
    <aside style={{
      width: '220px',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      backgroundColor: 'var(--color-bg-surface)',
      borderRight: '1px solid var(--color-border)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 100
    }}>
      <div className="flex items-center" style={{ height: '48px', padding: '0 16px', borderBottom: '1px solid var(--color-border)' }}>
        <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)' }}>AdminPanel</span>
      </div>
      
      <nav style={{ flexGrow: 1, padding: '16px 0', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <div className="text-section-label" style={{ padding: '0 16px', marginBottom: '8px' }}>
              {group.label}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  <item.icon size={16} />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
      
      <div style={{ padding: '16px', borderTop: '1px solid var(--color-border)' }}>
        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>v1.0</span>
      </div>
    </aside>
  );
}
