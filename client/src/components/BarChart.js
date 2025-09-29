import React from 'react';

// Animated SVG bar chart with rounded bars, month x-axis, and numeric y-axis from 6000+
export default function BarChart({ values = [], height = 260 }) {
  const width = 640;
  const padding = { top: 16, right: 16, bottom: 28, left: 44 };
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const data = normalize12(values);

  const minY = 6000;
  const maxY = Math.max(minY, ...data);
  const niceStep = niceTick((maxY - minY) / 4);
  const ticks = Array.from({ length: 5 }, (_, i) => minY + i * niceStep);

  const [progress, setProgress] = React.useState(0);
  React.useEffect(() => {
    let raf;
    const start = performance.now();
    const animate = (t) => {
      const p = Math.min(1, (t - start) / 800);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [values]);

  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;
  const colW = innerW / data.length;
  const barW = Math.max(12, colW * 0.6);
  const rx = 6;

  function yScale(v) {
    const clamped = Math.max(minY, Math.min(v, maxY));
    return padding.top + (1 - (clamped - minY) / (maxY - minY || 1)) * innerH;
  }

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
      <rect x="0" y="0" width={width} height={height} fill="#ffffff" />

      {/* Axes */}
      <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + innerH} stroke="#E5E7EB" />
      <line x1={padding.left} y1={padding.top + innerH} x2={padding.left + innerW} y2={padding.top + innerH} stroke="#E5E7EB" />

      {/* Y ticks and labels */}
      {ticks.map((t, i) => {
        const y = yScale(t);
        return (
          <g key={i}>
            <line x1={padding.left} y1={y} x2={padding.left + innerW} y2={y} stroke="#F3F4F6" />
            <text x={padding.left - 8} y={y} textAnchor="end" dominantBaseline="middle" fill="#747474" fontSize="10" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
              {formatNumber(t)}
            </text>
          </g>
        );
      })}

      {/* Bars */}
      {data.map((v, i) => {
        const x = padding.left + i * colW + (colW - barW) / 2;
        const y = yScale(minY + (v - minY) * progress);
        const h = padding.top + innerH - y;
        return (
          <rect key={i} x={x} y={y} width={barW} height={h} rx={rx} fill="#F7D96D" />
        );
      })}

      {/* X labels */}
      {months.map((m, i) => {
        const x = padding.left + i * colW + colW / 2;
        const y = padding.top + innerH + 16;
        return (
          <text key={m} x={x} y={y} textAnchor="middle" fill="#747474" fontSize="10" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
            {m}
          </text>
        );
      })}
    </svg>
  );
}

function normalize12(arr) {
  const a = Array.isArray(arr) ? arr.slice(0, 12) : [];
  while (a.length < 12) a.push(a[a.length - 1] ?? 6000);
  return a;
}

function niceTick(step) {
  const s = Math.max(1000, Math.ceil(step / 1000) * 1000);
  return s;
}

function formatNumber(n) {
  return n.toLocaleString();
}



