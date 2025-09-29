import React from 'react';

export default function WebhookManager({ webhooks, onAdd, onEdit, onDelete }) {
  const [open, setOpen] = React.useState(false);
  const [url, setUrl] = React.useState('');
  const [editing, setEditing] = React.useState(null);

  const submit = () => {
    if (!url) return;
    if (editing) {
      onEdit(editing.id, url);
    } else {
      onAdd(url);
    }
    setUrl('');
    setEditing(null);
    setOpen(false);
  };

  const startEdit = (wh) => {
    setEditing(wh);
    setUrl(wh.url);
    setOpen(true);
  };

  return (
    <div className="space-y-3" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
      <div className="flex items-center justify-between">
        <div className="text-xs" style={{ color: 'var(--text)', opacity: 0.7 }}>Register webhooks to receive events.</div>
        <button type="button" onClick={() => { setEditing(null); setUrl(''); setOpen(true); }} className="rounded bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700">Add New Webhook</button>
      </div>

      <ul className="space-y-2">
        {webhooks.map(w => (
          <li key={w.id} className="flex items-center justify-between rounded border border-app bg-app-panel px-3 py-2">
            <span className="truncate text-sm" style={{ color: 'var(--text)' }}>{w.url}</span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => startEdit(w)} className="rounded bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700">Edit</button>
              <button type="button" onClick={() => onDelete(w.id)} className="rounded bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700">Delete</button>
            </div>
          </li>
        ))}
        {webhooks.length === 0 && (
          <li className="text-xs" style={{ color: 'var(--text)', opacity: 0.7 }}>No webhooks yet.</li>
        )}
      </ul>

      {open && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-md rounded-lg border border-app bg-app-panel p-4 shadow-card">
            <div className="mb-3 text-sm font-semibold" style={{ color: 'var(--text)' }}>{editing ? 'Edit Webhook' : 'Add Webhook'}</div>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://yourapp.com/webhooks/event"
              className="mb-3 w-full rounded border px-3 py-2 text-sm"
              style={{ background: 'var(--panel)', color: 'var(--text)', borderColor: 'var(--border)' }}
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => { setOpen(false); setUrl(''); setEditing(null); }} className="rounded px-3 py-2 text-xs" style={{ color: 'var(--text)' }}>Cancel</button>
              <button type="button" onClick={submit} className="rounded bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}




