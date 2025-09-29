const express = require('express');
const router = express.Router();

// In-memory mock state
let accounts = [
  { platform: 'instagram', connected: false },
  { platform: 'twitter', connected: false },
  { platform: 'facebook', connected: true },
  { platform: 'linkedin', connected: false },
  { platform: 'tiktok', connected: false },
  { platform: 'youtube', connected: true },
];

let keys = [
  { id: 'k1', value: 'abcd-1234-efgh-5678' },
];

let webhooks = [
  { id: 'w1', url: 'https://example.com/webhooks/social' },
];

// Accounts
router.get('/accounts', (req, res) => {
  res.json({ accounts });
});

router.post('/connect/:platform', (req, res) => {
  const { platform } = req.params;
  const acc = accounts.find(a => a.platform === platform);
  if (!acc) return res.status(404).json({ message: 'Platform not found' });
  acc.connected = true;
  res.json({ message: `${platform} connected`, account: acc });
});

router.post('/disconnect/:platform', (req, res) => {
  const { platform } = req.params;
  const acc = accounts.find(a => a.platform === platform);
  if (!acc) return res.status(404).json({ message: 'Platform not found' });
  acc.connected = false;
  res.json({ message: `${platform} disconnected`, account: acc });
});

// API Keys
router.get('/keys', (req, res) => {
  res.json({ keys });
});

router.post('/generate', (req, res) => {
  const id = `k${Date.now()}`;
  const value = Math.random().toString(36).slice(2) + '-' + Math.random().toString(36).slice(2);
  const key = { id, value };
  keys.unshift(key);
  res.json({ message: 'Key generated', key });
});

router.delete('/key/:id', (req, res) => {
  const { id } = req.params;
  keys = keys.filter(k => k.id !== id);
  res.json({ message: 'Key deleted' });
});

// Webhooks
router.get('/webhooks', (req, res) => {
  res.json({ webhooks });
});

router.post('/webhooks', (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ message: 'url is required' });
  const wh = { id: 'w' + Date.now(), url };
  webhooks.unshift(wh);
  res.json({ message: 'Webhook added', webhook: wh });
});

router.put('/webhooks/:id', (req, res) => {
  const { id } = req.params;
  const { url } = req.body;
  const idx = webhooks.findIndex(w => w.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Webhook not found' });
  webhooks[idx].url = url || webhooks[idx].url;
  res.json({ message: 'Webhook updated', webhook: webhooks[idx] });
});

router.delete('/webhooks/:id', (req, res) => {
  const { id } = req.params;
  webhooks = webhooks.filter(w => w.id !== id);
  res.json({ message: 'Webhook deleted' });
});

module.exports = router;




