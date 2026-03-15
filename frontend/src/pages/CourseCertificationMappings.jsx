import React, { useState, useEffect } from 'react';
import PageHeader from '../components/layout/PageHeader';
import DataTable from '../components/ui/DataTable';
import Drawer from '../components/ui/Drawer';
import ConfirmModal from '../components/ui/ConfirmModal';
import Toggle from '../components/ui/Toggle';
import Badge from '../components/ui/Badge';
import { useToast } from '../components/ui/ToastProvider';
import { apiFetch } from '../api';

export default function CourseCertificationMappings() {
  const toast = useToast();
  const [data, setData] = useState([]);
  const [courses, setCourses] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Drawer state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ course: '', certification: '', primary_mapping: false });

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [mapRes, courseRes, certRes] = await Promise.all([
        apiFetch('/api/course-certification-mappings/'),
        apiFetch('/api/courses/'),
        apiFetch('/api/certifications/')
      ]);
      setData(mapRes);
      setCourses(courseRes);
      setCertifications(certRes);
    } catch (e) {
      toast.error('Failed to load mappings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const columns = [
    { key: 'id', header: 'ID', isMono: true },
    { key: 'course', header: 'Course', render: (r) => { 
        const c = courses.find(c => c.id === r.course);
        return c ? c.name : r.course;
    }},
    { key: 'certification', header: 'Certification', render: (r) => { 
        const cert = certifications.find(c => c.id === r.certification);
        return cert ? cert.name : r.certification;
    }},
    { key: 'primary_mapping', header: 'Primary', render: (r) => (
      r.primary_mapping ? <Badge type="primary">Primary</Badge> : <span className="text-meta">—</span>
    ) },
    { key: 'created_at', header: 'Created', isMeta: true, render: (r) => new Date(r.created_at).toLocaleDateString() }
  ];

  const handleSave = async () => {
    if (!formData.course) return toast.error('Course is required');
    if (!formData.certification) return toast.error('Certification is required');
    setSaving(true);
    try {
      if (editingItem) {
        await apiFetch(`/api/course-certification-mappings/${editingItem.id}/`, { method: 'PUT', body: JSON.stringify(formData) });
        toast.success('Mapping updated');
      } else {
        await apiFetch('/api/course-certification-mappings/', { method: 'POST', body: JSON.stringify(formData) });
        toast.success('Mapping created');
      }
      setIsDrawerOpen(false);
      loadData();
    } catch (e) {
      const msg = e.data ? Object.values(e.data).flat().join(' ') : 'Failed to save mapping';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await apiFetch(`/api/course-certification-mappings/${deletingItem.id}/`, { method: 'DELETE' });
      toast.success('Mapping deleted');
      setIsModalOpen(false);
      loadData();
    } catch (e) {
      toast.error('Failed to delete mapping');
    } finally {
      setDeleting(false);
    }
  };

  const openDrawer = (item = null) => {
    setEditingItem(item);
    setFormData(item 
      ? { course: item.course, certification: item.certification, primary_mapping: item.primary_mapping } 
      : { course: '', certification: '', primary_mapping: false }
    );
    setIsDrawerOpen(true);
  };

  const availableCertifications = formData.course ? certifications.filter(c => !c.course || c.course === Number(formData.course) || String(c.course) === String(formData.course)) : certifications;

  return (
    <div>
      <PageHeader 
        title="Course → Certification Mappings" 
        action={<button className="btn-primary" onClick={() => openDrawer()}>+ Add Mapping</button>} 
      />

      <div style={{ padding: '24px' }}>
        <DataTable 
          columns={columns} 
          data={data} 
          loading={loading}
          onEdit={openDrawer}
          onDelete={(row) => { setDeletingItem(row); setIsModalOpen(true); }}
        />
      </div>

      <Drawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        title={editingItem ? 'Edit Mapping' : 'Add Mapping'}
        onSave={handleSave}
        saving={saving}
      >
        <div className="flex-col" style={{ gap: '16px' }}>
          <label>
            Course *
            <select value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})}>
              <option value="">Select Course...</option>
              {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label>
            Certification *
            <select value={formData.certification} onChange={e => setFormData({...formData, certification: e.target.value})}>
              <option value="">Select Certification...</option>
              {availableCertifications.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <div className="flex items-center justify-between" style={{ marginTop: '8px' }}>
            <span className="text-label">Set as Primary Mapping</span>
            <Toggle isActive={formData.primary_mapping} onChange={(val) => setFormData({...formData, primary_mapping: val})} />
          </div>
        </div>
      </Drawer>

      <ConfirmModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        loading={deleting}
        itemName="this mapping"
        onConfirm={handleDelete}
      />
    </div>
  );
}
