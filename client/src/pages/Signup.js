import React, { useState } from 'react';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      // TODO: replace with real API call
      await new Promise(r => setTimeout(r, 600));
    } catch (err) {
      setError(err.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{background:'#e5e7eb', fontFamily:'Syne, system-ui, sans-serif'}}>
      <div className="rounded-2xl border border-gray-300 bg-white/70 p-6 shadow-card" style={{ width: 380 }}>
        <div className="mx-auto mb-4 flex w-24 items-center justify-center rounded-md" style={{background:'var(--brand-primary)'}}>
          <span className="py-2 text-xs font-extrabold text-gray-900">DATABYTES</span>
        </div>
        <h2 className="mb-2 text-center text-2xl font-semibold" style={{color:'#111827'}}>Sign <span style={{color:'var(--brand-primary)'}}>Up</span></h2>
        {error && <div className="danger" style={{ marginBottom: 12 }}>{error}</div>}
        <form onSubmit={onSubmit}>
          <label className="text-xs" style={{ display: 'block', marginBottom: 6, color:'#747474' }}>Full name *</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required
            className="w-full border-b border-gray-300 bg-transparent px-1 py-2 outline-none focus:border-[color:var(--brand-primary)]" />

          <label className="text-xs" style={{ display: 'block', marginBottom: 6, color:'#747474' }}>E-mail *</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
            className="w-full border-b border-gray-300 bg-transparent px-1 py-2 outline-none focus:border-[color:var(--brand-primary)]" />

          <label className="text-xs" style={{ display: 'block', marginBottom: 6, color:'#747474' }}>Password *</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
            className="w-full border-b border-gray-300 bg-transparent px-1 py-2 outline-none focus:border-[color:var(--brand-primary)]" />

          <div className="mt-3 text-right text-xs text-blue-600">Already have an account? <a href="/login">Log In</a></div>
          <button type="submit" disabled={loading}
            className="btn-primary mt-4 w-full">
            {loading ? 'Creating...' : 'Sign Up'}
          </button>
        </form>
      </div>
    </div>
  );
}


