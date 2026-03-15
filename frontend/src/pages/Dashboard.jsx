import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import { apiFetch } from '../api';

export default function Dashboard() {
  const navigate = useNavigate();
  const [counts, setCounts] = useState({
    vendors: 0, products: 0, courses: 0, certifications: 0,
    vpMappings: 0, pcMappings: 0, ccMappings: 0
  });
  const [status, setStatus] = useState({ api: 'checking' });

  useEffect(() => {
    async function loadData() {
      try {
        const [v, p, c, cert, vp, pc, cc] = await Promise.all([
          apiFetch('/api/vendors/').catch(() => []),
          apiFetch('/api/products/').catch(() => []),
          apiFetch('/api/courses/').catch(() => []),
          apiFetch('/api/certifications/').catch(() => []),
          apiFetch('/api/vendor-product-mappings/').catch(() => []),
          apiFetch('/api/product-course-mappings/').catch(() => []),
          apiFetch('/api/course-certification-mappings/').catch(() => [])
        ]);
        
        setCounts({
          vendors: v.length || 0,
          products: p.length || 0,
          courses: c.length || 0,
          certifications: cert.length || 0,
          vpMappings: vp.length || 0,
          pcMappings: pc.length || 0,
          ccMappings: cc.length || 0
        });
        setStatus({ api: 'online' });
      } catch (e) {
        setStatus({ api: 'offline' });
      }
    }
    loadData();
  }, []);

  const cards = [
    { label: 'Vendors', value: counts.vendors },
    { label: 'Products', value: counts.products },
    { label: 'Courses', value: counts.courses },
    { label: 'Certifications', value: counts.certifications },
    { label: 'Vendor-Product Mappings', value: counts.vpMappings },
    { label: 'Product-Course Mappings', value: counts.pcMappings },
    { label: 'Course-Certification Mappings', value: counts.ccMappings }
  ];

  const quickLinks = [
    { label: 'View Vendors', path: '/vendors' },
    { label: 'View Products', path: '/products' },
    { label: 'View Courses', path: '/courses' },
    { label: 'View Certifications', path: '/certifications' },
    { label: 'Manage VP Mappings', path: '/mappings/vendor-product' },
    { label: 'Manage PC Mappings', path: '/mappings/product-course' },
    { label: 'Manage CC Mappings', path: '/mappings/course-certification' }
  ];

  return (
    <div>
      <PageHeader title="Dashboard Overview" />
      
      <div style={{ padding: '32px 24px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
          gap: '16px',
          marginBottom: '48px'
        }}>
          {cards.map(c => (
            <div key={c.label} className="card" style={{ padding: '20px 24px' }}>
              <div style={{ fontSize: '28px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                {c.value}
              </div>
              <div className="text-meta" style={{ marginTop: '4px' }}>
                {c.label}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '24px' }}>
          <div className="card" style={{ padding: '24px' }}>
            <h2 className="text-section-label" style={{ marginBottom: '16px' }}>Quick Navigation</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {quickLinks.map(link => (
                <button 
                  key={link.label} 
                  className="btn-ghost" 
                  onClick={() => navigate(link.path)}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="card" style={{ padding: '24px' }}>
            <h2 className="text-section-label" style={{ marginBottom: '16px' }}>System Status</h2>
            <div className="flex items-center justify-between" style={{ padding: '12px 16px', backgroundColor: 'var(--color-bg-base)', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
              <span className="text-mono" style={{ fontSize: '11px' }}>http://127.0.0.1:8000/api/</span>
              <div className="flex items-center" style={{ gap: '8px' }}>
                <span className="text-meta">{status.api === 'online' ? 'Connected' : status.api === 'offline' ? 'Offline' : 'Checking...'}</span>
                <div style={{ 
                  width: '8px', 
                  height: '8px', 
                  borderRadius: '50%', 
                  backgroundColor: status.api === 'online' ? 'var(--color-success)' : status.api === 'offline' ? 'var(--color-error)' : 'var(--color-warning)' 
                }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
