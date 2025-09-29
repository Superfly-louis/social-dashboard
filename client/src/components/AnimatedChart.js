import React, { useEffect, useState } from 'react';

export default function AnimatedChart({ data, height = 300 }) {
  const [animationProgress, setAnimationProgress] = useState(0);
  const [showAnnotation, setShowAnnotation] = useState(false);

  const width = 700;
  const padding = 40;
  
  // Default data based on the image
  const defaultData = [
    { day: 'Mon', time: '10-12 AM', value: 2 },
    { day: 'Tue', time: '8-10 AM', value: 1 },
    { day: 'Wed', time: '1-2 PM', value: 3 },
    { day: 'Thu', time: '10-12 AM', value: 2 },
    { day: 'Fri', time: '3-4 PM', value: 4 },
    { day: 'Sat', time: '3-4 PM', value: 4 },
    { day: 'Sun', time: '5-7 PM', value: 5 }
  ];

  const chartData = data || defaultData;
  const timeRanges = ['8-10 AM', '10-12 AM', '1-2 PM', '3-4 PM', '5-7 PM'];
  const days = chartData.map(d => d.day);

  // Animation effect
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      setAnimationProgress(progress);
      
      // Show annotation when animation reaches 80%
      if (progress >= 0.8 && !showAnnotation) {
        setShowAnnotation(true);
      }
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [showAnnotation]);

  // Calculate coordinates
  const getX = (index) => padding + (index * (width - padding * 2)) / Math.max(1, days.length - 1);
  const getY = (value) => padding + (1 - (value - 1) / 4) * (height - padding * 2);

  // Generate animated path
  const generateAnimatedPath = () => {
    const points = chartData.slice(0, Math.ceil(chartData.length * animationProgress));
    if (points.length < 2) return '';

    const pathData = points.map((point, index) => {
      const x = getX(index);
      const y = getY(point.value);
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    return pathData;
  };

  // Generate grid lines
  const generateGridLines = () => {
    const lines = [];
    
    // Horizontal grid lines (time ranges)
    timeRanges.forEach((time, index) => {
      const y = padding + (index * (height - padding * 2)) / (timeRanges.length - 1);
      lines.push(
        <line
          key={`h-${index}`}
          x1={padding}
          y1={y}
          x2={width - padding}
          y2={y}
          stroke="#e5e7eb"
          strokeWidth="1"
          opacity="0.5"
        />
      );
    });

    // Vertical grid lines (days)
    days.forEach((day, index) => {
      const x = getX(index);
      lines.push(
        <line
          key={`v-${index}`}
          x1={x}
          y1={padding}
          x2={x}
          y2={height - padding}
          stroke="#e5e7eb"
          strokeWidth="1"
          opacity="0.3"
        />
      );
    });

    return lines;
  };

  // Generate animated circles for data points
  const generateDataPoints = () => {
    return chartData.slice(0, Math.ceil(chartData.length * animationProgress)).map((point, index) => {
      const x = getX(index);
      const y = getY(point.value);
      
      return (
        <circle
          key={`point-${index}`}
          cx={x}
          cy={y}
          r="6"
          fill="#fbbf24"
          stroke="#f59e0b"
          strokeWidth="2"
          opacity={animationProgress}
          style={{
            animation: 'pulse 2s infinite',
            animationDelay: `${index * 0.2}s`
          }}
        />
      );
    });
  };

  return (
    <div className="relative">
      <svg 
        width="100%" 
        height={height} 
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
      >
        <defs>
          <style>{`
            @keyframes pulse {
              0%, 100% { opacity: 0.7; transform: scale(1); }
              50% { opacity: 1; transform: scale(1.1); }
            }
            @keyframes fadeInUp {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes drawLine {
              from { stroke-dashoffset: 1000; }
              to { stroke-dashoffset: 0; }
            }
          `}</style>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Background */}
        <rect x="0" y="0" width={width} height={height} fill="#f9fafb" />

        {/* Grid lines */}
        {generateGridLines()}

        {/* Animated line */}
        <path
          d={generateAnimatedPath()}
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={animationProgress}
          style={{
            strokeDasharray: '1000',
            strokeDashoffset: `${1000 * (1 - animationProgress)}`,
            animation: 'drawLine 2s ease-in-out'
          }}
        />

        {/* Data points */}
        {generateDataPoints()}

        {/* X-axis labels (Days) */}
        {days.map((day, index) => (
          <text
            key={`x-label-${index}`}
            x={getX(index)}
            y={height - 10}
            textAnchor="middle"
            className="text-xs fill-gray-600"
            style={{ fontFamily: 'Syne, system-ui, sans-serif' }}
          >
            {day}
          </text>
        ))}

        {/* Y-axis labels (Time ranges) */}
        {timeRanges.map((time, index) => {
          const y = padding + (index * (height - padding * 2)) / (timeRanges.length - 1);
          return (
            <text
              key={`y-label-${index}`}
              x={15}
              y={y + 5}
              textAnchor="end"
              className="text-xs fill-gray-600"
              style={{ fontFamily: 'Syne, system-ui, sans-serif' }}
            >
              {time}
            </text>
          );
        })}
      </svg>

      {/* Animated annotation */}
      {showAnnotation && (
        <div
          className="absolute top-20 left-1/2 transform -translate-x-1/2 bg-white rounded-lg px-4 py-2 shadow-lg border border-yellow-200"
          style={{
            animation: 'fadeInUp 0.8s ease-out',
            fontFamily: 'Syne, system-ui, sans-serif'
          }}
        >
          <span className="text-yellow-600 font-semibold text-sm">
            📈 Drastic Increase
          </span>
        </div>
      )}

      {/* Chart title */}
      <div 
        className="text-center mt-4 text-sm font-semibold text-gray-800"
        style={{ fontFamily: 'Syne, system-ui, sans-serif' }}
      >
        Activity Trends Over Time
      </div>
    </div>
  );
}





