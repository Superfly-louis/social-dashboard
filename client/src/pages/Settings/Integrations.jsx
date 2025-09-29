import React from 'react';
import IntegrationCard from '../../components/integrations/IntegrationCard';
import ApiKeyManager from '../../components/integrations/ApiKeyManager';
import WebhookManager from '../../components/integrations/WebhookManager';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/integrations';

export default function Integrations() {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [accounts, setAccounts] = React.useState([]);
  const [keys, setKeys] = React.useState([]);
  const [webhooks, setWebhooks] = React.useState([]);

  const loadAll = React.useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [accRes, keysRes, whRes] = await Promise.all([
        axios.get(`${API_BASE}/accounts`),
        axios.get(`${API_BASE}/keys`),
        axios.get(`${API_BASE}/webhooks`)
      ]);
      setAccounts(accRes.data.accounts || []);
      setKeys(keysRes.data.keys || []);
      setWebhooks(whRes.data.webhooks || []);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to load integrations');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => { loadAll(); }, [loadAll]);

  const handleConnect = async (platform) => {
    try {
      await axios.post(`${API_BASE}/connect/${platform}`);
      await loadAll();
      alert(`${platform} connected`);
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to connect');
    }
  };

  const handleDisconnect = async (platform) => {
    if (!window.confirm(`Disconnect ${platform}?`)) return;
    try {
      await axios.post(`${API_BASE}/disconnect/${platform}`);
      await loadAll();
      alert(`${platform} disconnected`);
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to disconnect');
    }
  };

  const handleGenerateKey = async () => {
    try {
      await axios.post(`${API_BASE}/generate`);
      await loadAll();
      alert('New API key generated');
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to generate key');
    }
  };

  const handleDeleteKey = async (id) => {
    if (!window.confirm('Delete this key?')) return;
    try {
      await axios.delete(`${API_BASE}/key/${id}`);
      await loadAll();
      alert('Key deleted');
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to delete key');
    }
  };

  const handleAddWebhook = async (url) => {
    try {
      await axios.post(`${API_BASE}/webhooks`, { url });
      await loadAll();
      alert('Webhook added');
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to add webhook');
    }
  };

  const handleEditWebhook = async (id, url) => {
    try {
      await axios.put(`${API_BASE}/webhooks/${id}`, { url });
      await loadAll();
      alert('Webhook updated');
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to update webhook');
    }
  };

  const handleDeleteWebhook = async (id) => {
    if (!window.confirm('Delete this webhook?')) return;
    try {
      await axios.delete(`${API_BASE}/webhooks/${id}`);
      await loadAll();
      alert('Webhook deleted');
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to delete webhook');
    }
  };

  return (
    <div className="space-y-6">
      {loading && <div>Loading integrations...</div>}
      {error && <div className="text-red-500">{error}</div>}

      {!loading && !error && (
        <>
          <section className="rounded-lg border border-app bg-app-panel p-4 shadow-card">
            <h3 className="mb-4 text-sm font-semibold" style={{ color: 'var(--text)' }}>Connected Accounts</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {accounts.map(acc => (
                <IntegrationCard key={acc.platform} account={acc} onConnect={handleConnect} onDisconnect={handleDisconnect} />
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-app bg-app-panel p-4 shadow-card">
            <h3 className="mb-4 text-sm font-semibold" style={{ color: 'var(--text)' }}>API Keys</h3>
            <ApiKeyManager keys={keys} onGenerate={handleGenerateKey} onDelete={handleDeleteKey} />
          </section>

          <section className="rounded-lg border border-app bg-app-panel p-4 shadow-card">
            <h3 className="mb-4 text-sm font-semibold" style={{ color: 'var(--text)' }}>Webhooks</h3>
            <WebhookManager webhooks={webhooks} onAdd={handleAddWebhook} onEdit={handleEditWebhook} onDelete={handleDeleteWebhook} />
          </section>
        </>
      )}
    </div>
  );
}




