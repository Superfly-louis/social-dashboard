import React from 'react';

export default function ApiKeyManager({ keys, onGenerate, onDelete }) {
  const copy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      alert('Copied to clipboard');
    } catch (e) {
      alert('Copy failed');
    }
  };

  const mask = (key) => {
    if (!key) return '';
    const last4 = key.slice(-4);
    return '********' + last4;
  };

  return (
    <div className="space-y-3" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs" style={{ color: 'var(--text)', opacity: 0.7 }}>Manage API keys for programmatic access.</div>
        <button type="button" onClick={onGenerate} className="rounded bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700">Generate New Key</button>
      </div>
      <ul className="space-y-2">
        {keys.map(k => (
          <li key={k.id} className="flex items-center justify-between rounded border border-app bg-app-panel px-3 py-2">
            <span className="text-sm" style={{ color: 'var(--text)' }}>{mask(k.value)}</span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => copy(k.value)} className="rounded bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700">Copy</button>
              <button type="button" onClick={() => onDelete(k.id)} className="rounded bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700">Delete</button>
            </div>
          </li>
        ))}
        {keys.length === 0 && (
          <li className="text-xs" style={{ color: 'var(--text)', opacity: 0.7 }}>No keys yet. Generate one to get started.</li>
        )}
      </ul>
    </div>
  );
}




