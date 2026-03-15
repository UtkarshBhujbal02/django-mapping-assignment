import React, { useState, useEffect } from 'react';
import PageHeader from '../components/layout/PageHeader';
import DataTable from '../components/ui/DataTable';
import Drawer from '../components/ui/Drawer';
import ConfirmModal from '../components/ui/ConfirmModal';
import Toggle from '../components/ui/Toggle';
import { useToast } from '../components/ui/ToastProvider';
import { apiFetch } from '../api';

export default function Vendors() {
  const toast = useToast();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showInactive, setShowInactive] = useState(false);
  
  // Drawer state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ name: '', code: '', description: '', is_active: true });

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await apiFetch('/api/vendors/');
      setData(res);
    } catch (e) {
      toast.error('Failed to load vendors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleToggleActive = async (row, val) => {
    try {
      await apiFetch(`/api/vendors/${row.id}/`, {
        method: 'PATCH',
        body: JSON.stringify({ is_active: val })
      });
      setData(prev => prev.map(item => item.id === row.id ? { ...item, is_active: val } : item));
      toast.success('Vendor updated');
    } catch (e) {
      toast.error('Failed to update status');
    }
  };

  const filteredData = data.filter(item => {
    if (!showInactive && !item.is_active) return false;
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const columns = [
    { key: 'id', header: 'ID', isMono: true },
    { key: 'code', header: 'Code', isMono: true },
    { key: 'name', header: 'Name' },
    { key: 'description', header: 'Description', render: (r) => <div style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.description}</div> },
    { key: 'is_active', header: 'Active', render: (r) => <Toggle isActive={r.is_active} onChange={(val) => handleToggleActive(r, val)} /> },
    { key: 'created_at', header: 'Created', isMeta: true, render: (r) => new Date(r.created_at).toLocaleDateString() }
  ];

  const handleSave = async () => {
    if (!formData.name) return toast.error('Name is required');
    if (!formData.code) return toast.error('Code is required');
    setSaving(true);
    try {
      if (editingItem) {
        await apiFetch(`/api/vendors/${editingItem.id}/`, {
          method: 'PUT',
          body: JSON.stringify(formData)
        });
        toast.success('Vendor updated');
      } else {
        await apiFetch('/api/vendors/', {
          method: 'POST',
          body: JSON.stringify(formData)
        });
        toast.success('Vendor created');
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
      await apiFetch(`/api/vendors/${deletingItem.id}/`, { method: 'DELETE' });
      toast.success('Vendor deleted');
      setIsModalOpen(false);
      loadData();
    } catch (e) {
      toast.error('Failed to delete vendor');
    } finally {
      setDeleting(false);
    }
  };

  const openDrawer = (item = null) => {
    setEditingItem(item);
    setFormData(item ? { name: item.name, code: item.code, description: item.description, is_active: item.is_active } : { name: '', code: '', description: '', is_active: true });
    setIsDrawerOpen(true);
  };

  return (
    <div>
      <PageHeader 
        title="Vendors" 
        action={<button className="btn-primary" onClick={() => openDrawer()}>+ Add Vendor</button>} 
      />
      
      <div style={{ padding: '0 24px', position: 'sticky', top: '48px', backgroundColor: 'var(--color-bg-base)', zIndex: 40, borderBottom: '1px solid var(--color-border)' }}>
        <div className="flex items-center justify-between" style={{ height: '48px' }}>
          <input 
            type="text" 
            placeholder="Search vendors..." 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
            style={{ width: '240px' }} 
          />
          <label className="flex items-center" style={{ flexDirection: 'row', cursor: 'pointer', gap: '8px' }}>
            <input type="checkbox" checked={showInactive} onChange={e => setShowInactive(e.target.checked)} />
            Show inactive only
          </label>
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
        title={editingItem ? `Edit Vendor — ${editingItem.name}` : 'Add Vendor'}
        onSave={handleSave}
        saving={saving}
      >
        <div className="flex-col" style={{ gap: '16px' }}>
          <label>
            Name
            <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} autoFocus />
          </label>
          <label>
            Code * (Unique)
            <input value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} />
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
