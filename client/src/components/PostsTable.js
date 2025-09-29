import React from 'react';

export default function PostsTable({ posts }) {
  return (
    <div className="overflow-x-auto" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
      <table className="w-full border-collapse" style={{ color: 'var(--text)' }}>
        <thead style={{ background: 'rgba(0,0,0,0.05)' }}>
          <tr>
            {['Post', 'Date', 'Engagement', 'Likes', 'Comments', 'Shares'].map(h => (
              <th key={h} className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text)', opacity: 0.7 }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {posts.map(p => (
            <tr key={p.id} className="border-t" style={{ borderColor: 'var(--border)' }}>
              <td className="px-3 py-2 text-sm" style={{ color: 'var(--text)' }}>{p.content}</td>
              <td className="px-3 py-2 text-sm" style={{ color: 'var(--text)', opacity: 0.8 }}>{new Date(p.date).toLocaleString()}</td>
              <td className="px-3 py-2 text-sm"><span className="rounded-full px-2 py-0.5 text-xs font-medium" style={{background:'rgba(243, 193, 23, 0.15)', color:'#F3C017'}}>Good</span></td>
              <td className="px-3 py-2 text-sm" style={{ color: 'var(--text)' }}>{p.likes}</td>
              <td className="px-3 py-2 text-sm" style={{ color: 'var(--text)' }}>{p.comments}</td>
              <td className="px-3 py-2 text-sm" style={{ color: 'var(--text)' }}>{p.shares}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}



