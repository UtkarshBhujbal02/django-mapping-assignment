import React, { useState, useEffect } from 'react';
import PageHeader from '../components/layout/PageHeader';
import DataTable from '../components/ui/DataTable';
import Drawer from '../components/ui/Drawer';
import ConfirmModal from '../components/ui/ConfirmModal';
import Toggle from '../components/ui/Toggle';
import Badge from '../components/ui/Badge';
import { useToast } from '../components/ui/ToastProvider';
import { apiFetch } from '../api';

export default function ProductCourseMappings() {
  const toast = useToast();
  const [data, setData] = useState([]);
  const [products, setProducts] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Drawer state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ product: '', course: '', primary_mapping: false });

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [mapRes, prodRes, courseRes] = await Promise.all([
        apiFetch('/api/product-course-mappings/'),
        apiFetch('/api/products/'),
        apiFetch('/api/courses/')
      ]);
      setData(mapRes);
      setProducts(prodRes);
      setCourses(courseRes);
    } catch (e) {
      toast.error('Failed to load mappings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const columns = [
    { key: 'id', header: 'ID', isMono: true },
    { key: 'product', header: 'Product', render: (r) => { 
        const p = products.find(p => p.id === r.product);
        return p ? p.name : r.product;
    }},
    { key: 'course', header: 'Course', render: (r) => { 
        const c = courses.find(c => c.id === r.course);
        return c ? c.name : r.course;
    }},
    { key: 'primary_mapping', header: 'Primary', render: (r) => (
      r.primary_mapping ? <Badge type="primary">Primary</Badge> : <span className="text-meta">—</span>
    ) },
    { key: 'created_at', header: 'Created', isMeta: true, render: (r) => new Date(r.created_at).toLocaleDateString() }
  ];

  const handleSave = async () => {
    if (!formData.product) return toast.error('Product is required');
    if (!formData.course) return toast.error('Course is required');
    setSaving(true);
    try {
      if (editingItem) {
        await apiFetch(`/api/product-course-mappings/${editingItem.id}/`, { method: 'PUT', body: JSON.stringify(formData) });
        toast.success('Mapping updated');
      } else {
        await apiFetch('/api/product-course-mappings/', { method: 'POST', body: JSON.stringify(formData) });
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
      await apiFetch(`/api/product-course-mappings/${deletingItem.id}/`, { method: 'DELETE' });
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
      ? { product: item.product, course: item.course, primary_mapping: item.primary_mapping } 
      : { product: '', course: '', primary_mapping: false }
    );
    setIsDrawerOpen(true);
  };

  const availableCourses = formData.product ? courses.filter(c => !c.product || c.product === Number(formData.product) || String(c.product) === String(formData.product)) : courses;

  return (
    <div>
      <PageHeader 
        title="Product → Course Mappings" 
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
            Product *
            <select value={formData.product} onChange={e => setFormData({...formData, product: e.target.value})}>
              <option value="">Select Product...</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
          <label>
            Course *
            <select value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})}>
              <option value="">Select Course...</option>
              {availableCourses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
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
