import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

export default function DataTable({ columns, data, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="w-full">
        <table className="w-full" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key || col.header} className="text-section-label" style={{ padding: '10px 16px', textAlign: 'left', borderBottom: '1px solid var(--color-border)' }}>
                  {col.header}
                </th>
              ))}
              <th className="text-section-label" style={{ padding: '10px 16px', textAlign: 'center', borderBottom: '1px solid var(--color-border)', width: '80px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--color-border)', height: '36px' }}>
                <td colSpan={columns.length + 1} style={{ padding: '0 16px' }}>
                  <div style={{ height: '14px', backgroundColor: 'var(--color-bg-hover)', borderRadius: '4px', width: '100%', animation: 'pulse 1.5s infinite' }} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div style={{ padding: '48px', textAlign: 'center', color: 'var(--color-text-muted)' }} className="text-body">
        No records found.
      </div>
    );
  }

  return (
    <div className="w-full">
      <table className="w-full" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key || col.header} className="text-section-label" style={{ padding: '10px 16px', textAlign: 'left', borderBottom: '1px solid var(--color-border)' }}>
                {col.header}
              </th>
            ))}
            {(onEdit || onDelete) && (
              <th className="text-section-label" style={{ padding: '10px 16px', textAlign: 'center', borderBottom: '1px solid var(--color-border)', width: '80px' }}>Actions</th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id} className="table-row" style={{ borderBottom: '1px solid var(--color-border)', height: '36px', transition: 'background-color 150ms ease' }}>
              {columns.map((col) => (
                <td key={col.key || col.header} style={{ padding: '8px 16px', color: col.isMeta ? 'var(--color-text-secondary)' : 'inherit' }} className={col.isMono ? 'text-mono' : 'text-body'}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td style={{ padding: '8px 16px', textAlign: 'center' }}>
                  <div className="flex items-center" style={{ gap: '4px', justifyContent: 'center' }}>
                    {onEdit && (
                      <button className="btn-icon" onClick={() => onEdit(row)} title="Edit">
                        <Edit2 size={14} />
                      </button>
                    )}
                    {onDelete && (
                      <button className="btn-danger btn-icon" onClick={() => onDelete(row)} title="Delete" style={{ padding: '4px', border: 'none' }}>
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
