import React, { useState, useEffect } from 'react';
import PageHeader from '../components/layout/PageHeader';
import DataTable from '../components/ui/DataTable';
import Drawer from '../components/ui/Drawer';
import ConfirmModal from '../components/ui/ConfirmModal';
import Toggle from '../components/ui/Toggle';
import { useToast } from '../components/ui/ToastProvider';
import { apiFetch } from '../api';

export default function Certifications() {
  const toast = useToast();
  const [data, setData] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  
  // Drawer state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ name: '', code: '', description: '', course: '', is_active: true });

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const url = courseFilter ? `/api/certifications/?course_id=${courseFilter}` : '/api/certifications/';
      const [certRes, courseRes] = await Promise.all([
        apiFetch(url),
        apiFetch('/api/courses/')
      ]);
      setData(certRes);
      setCourses(courseRes);
    } catch (e) {
      toast.error('Failed to load certifications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, [courseFilter]);

  const handleToggleActive = async (row, val) => {
    try {
      await apiFetch(`/api/certifications/${row.id}/`, {
        method: 'PATCH',
        body: JSON.stringify({ is_active: val })
      });
      setData(prev => prev.map(item => item.id === row.id ? { ...item, is_active: val } : item));
      toast.success('Certification updated');
    } catch (e) {
      toast.error('Failed to update status');
    }
  };

  const filteredData = data.filter(item => {
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const columns = [
    { key: 'id', header: 'ID', isMono: true },
    { key: 'code', header: 'Code', isMono: true },
    { key: 'name', header: 'Name' },
    { key: 'description', header: 'Description', render: (r) => <div style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.description}</div> },
    { key: 'course', header: 'Course', render: (r) => { 
        const c = courses.find(course => course.id === r.course);
        return c ? c.name : r.course;
    }},
    { key: 'is_active', header: 'Active', render: (r) => <Toggle isActive={r.is_active} onChange={(val) => handleToggleActive(r, val)} /> },
    { key: 'created_at', header: 'Created', isMeta: true, render: (r) => new Date(r.created_at).toLocaleDateString() }
  ];

  const handleSave = async () => {
    if (!formData.name) return toast.error('Name is required');
    if (!formData.code) return toast.error('Code is required');
    if (!formData.course) return toast.error('Course is required');
    setSaving(true);
    try {
      if (editingItem) {
        await apiFetch(`/api/certifications/${editingItem.id}/`, { method: 'PUT', body: JSON.stringify(formData) });
        toast.success('Certification updated');
      } else {
        await apiFetch('/api/certifications/', { method: 'POST', body: JSON.stringify(formData) });
        toast.success('Certification created');
      }
      setIsDrawerOpen(false);
      loadData();
    } catch (e) {
      const msg = e.data ? Object.values(e.data).flat().join(' ') : 'Failed to save';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await apiFetch(`/api/certifications/${deletingItem.id}/`, { method: 'DELETE' });
      toast.success('Certification deleted');
      setIsModalOpen(false);
      loadData();
    } catch (e) {
      toast.error('Failed to delete certification');
    } finally {
      setDeleting(false);
    }
  };

  const openDrawer = (item = null) => {
    setEditingItem(item);
    setFormData(item 
      ? { name: item.name, code: item.code, description: item.description, course: item.course, is_active: item.is_active } 
      : { name: '', code: '', description: '', course: '', is_active: true }
    );
    setIsDrawerOpen(true);
  };

  return (
    <div>
      <PageHeader 
        title="Certifications" 
        action={<button className="btn-primary" onClick={() => openDrawer()}>+ Add Certification</button>} 
      />
      
      <div style={{ padding: '0 24px', position: 'sticky', top: '48px', backgroundColor: 'var(--color-bg-base)', zIndex: 40, borderBottom: '1px solid var(--color-border)' }}>
        <div className="flex items-center justify-between" style={{ height: '48px', gap: '16px' }}>
          <select value={courseFilter} onChange={e => setCourseFilter(e.target.value)} style={{ width: '200px' }}>
            <option value="">All Courses</option>
            {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input 
            type="text" 
            placeholder="Search certifications..." 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
            style={{ width: '240px' }} 
          />
        </div>
      </div>

      <div style={{ padding: '24px' }}>
        <DataTable 
          columns={columns} 
          data={filteredData} 
          loading={loading}
          onEdit={openDrawer}
          onDelete={(row) => { setDeletingItem(row); setIsModalOpen(true); }}
        />
      </div>

      <Drawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        title={editingItem ? `Edit Certification — ${editingItem.name}` : 'Add Certification'}
        onSave={handleSave}
        saving={saving}
      >
        <div className="flex-col" style={{ gap: '16px' }}>
          <label>
            Name *
            <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </label>
          <label>
            Code * (Unique)
            <input value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} />
          </label>
          <label>
            Course *
            <select value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})}>
              <option value="">Select Course...</option>
              {courses.filter(c => c.is_active).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label>
            Description
            <textarea rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          </label>
          <div className="flex items-center justify-between" style={{ marginTop: '8px' }}>
            <span className="text-label">Active</span>
            <Toggle isActive={formData.is_active} onChange={(val) => setFormData({...formData, is_active: val})} />
          </div>
        </div>
      </Drawer>

      <ConfirmModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        loading={deleting}
        itemName={deletingItem?.name}
        onConfirm={handleDelete}
      />
    </div>
  );
}
