import React from 'react';

const platformMeta = {
  instagram: { label: 'Instagram', logo: '/logos/instagram.svg' },
  twitter: { label: 'Twitter/X', logo: '/logos/twitter.svg' },
  facebook: { label: 'Facebook', logo: '/logos/facebook.svg' },
  linkedin: { label: 'LinkedIn', logo: '/logos/linkedin.svg' },
  tiktok: { label: 'TikTok', logo: '/logos/tiktok.svg' },
  youtube: { label: 'YouTube', logo: '/logos/youtube.svg' },
};

export default function IntegrationCard({ account, onConnect, onDisconnect }) {
  const meta = platformMeta[account.platform] || { label: account.platform, logo: '' };
  const connected = !!account.connected;
  return (
    <div className="rounded-lg border border-app bg-app-panel p-4 shadow-card" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded border" style={{ borderColor: 'var(--border)', background: 'var(--panel)' }}>
            {meta.logo ? (
              <img src={meta.logo} alt={`${meta.label} logo`} className="h-5 w-5" />
            ) : (
              <span className="h-4 w-4 rounded" style={{ background: '#9ca3af' }} />
            )}
          </span>
          <div>
            <div className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{meta.label}</div>
            <div className="text-xs" style={{ color: connected ? '#16a34a' : '#ef4444' }}>
              {connected ? 'Connected ✅' : 'Not Connected ❌'}
            </div>
          </div>
        </div>
        {connected ? (
          <button
            type="button"
            onClick={() => onDisconnect(account.platform)}
            className="rounded bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700"
          >
            Disconnect
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onConnect(account.platform)}
            className="rounded px-3 py-2 text-xs font-medium text-gray-900 hover:opacity-90"
            style={{ background: 'var(--brand-primary)' }}
          >
            Connect
          </button>
        )}
      </div>
    </div>
  );
}


