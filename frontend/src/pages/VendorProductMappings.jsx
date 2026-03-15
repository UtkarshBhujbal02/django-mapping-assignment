import React, { useState, useEffect } from 'react';
import PageHeader from '../components/layout/PageHeader';
import DataTable from '../components/ui/DataTable';
import Drawer from '../components/ui/Drawer';
import ConfirmModal from '../components/ui/ConfirmModal';
import Toggle from '../components/ui/Toggle';
import Badge from '../components/ui/Badge';
import { useToast } from '../components/ui/ToastProvider';
import { apiFetch } from '../api';

export default function VendorProductMappings() {
  const toast = useToast();
  const [data, setData] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Drawer state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({ vendor: '', product: '', primary_mapping: false });

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [mapRes, vendRes, prodRes] = await Promise.all([
        apiFetch('/api/vendor-product-mappings/'),
        apiFetch('/api/vendors/'),
        apiFetch('/api/products/')
      ]);
      setData(mapRes);
      setVendors(vendRes);
      setProducts(prodRes);
    } catch (e) {
      toast.error('Failed to load mappings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const columns = [
    { key: 'id', header: 'ID', isMono: true },
    { key: 'vendor', header: 'Vendor', render: (r) => { 
        const v = vendors.find(v => v.id === r.vendor);
        return v ? v.name : r.vendor;
    }},
    { key: 'product', header: 'Product', render: (r) => { 
        const p = products.find(p => p.id === r.product);
        return p ? p.name : r.product;
    }},
    { key: 'primary_mapping', header: 'Primary', render: (r) => (
      r.primary_mapping ? <Badge type="primary">Primary</Badge> : <span className="text-meta">—</span>
    ) },
    { key: 'created_at', header: 'Created', isMeta: true, render: (r) => new Date(r.created_at).toLocaleDateString() }
  ];

  const handleSave = async () => {
    if (!formData.vendor) return toast.error('Vendor is required');
    if (!formData.product) return toast.error('Product is required');
    setSaving(true);
    try {
      if (editingItem) {
        await apiFetch(`/api/vendor-product-mappings/${editingItem.id}/`, { method: 'PUT', body: JSON.stringify(formData) });
        toast.success('Mapping updated');
      } else {
        await apiFetch('/api/vendor-product-mappings/', { method: 'POST', body: JSON.stringify(formData) });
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
      await apiFetch(`/api/vendor-product-mappings/${deletingItem.id}/`, { method: 'DELETE' });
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
      ? { vendor: item.vendor, product: item.product, primary_mapping: item.primary_mapping } 
      : { vendor: '', product: '', primary_mapping: false }
    );
    setIsDrawerOpen(true);
  };

  // Optionally filter products based on selected vendor
  const availableProducts = formData.vendor ? products.filter(p => !p.vendor || p.vendor === Number(formData.vendor) || String(p.vendor) === String(formData.vendor)) : products;

  return (
    <div>
      <PageHeader 
        title="Vendor → Product Mappings" 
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
            Vendor *
            <select value={formData.vendor} onChange={e => setFormData({...formData, vendor: e.target.value})}>
              <option value="">Select Vendor...</option>
              {vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
            </select>
          </label>
          <label>
            Product *
            <select value={formData.product} onChange={e => setFormData({...formData, product: e.target.value})}>
              <option value="">Select Product...</option>
              {availableProducts.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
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
