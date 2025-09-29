import React from 'react';

// Placeholder chart: simple SVG line for likes
export default function Chart({ data, height = 200 }) {
  const width = 600;
  const padding = 24;
  const likes = data?.map(d => d.likes) || [];
  const max = Math.max(1, ...likes);
  const points = likes.map((v, i) => {
    const x = padding + (i * (width - padding * 2)) / Math.max(1, likes.length - 1);
    const y = padding + (1 - v / max) * (height - padding * 2);
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
      <rect x="0" y="0" width={width} height={height} fill="#091022" />
      <polyline points={points} fill="none" stroke="#60a5fa" strokeWidth="2" />
    </svg>
  );
}


