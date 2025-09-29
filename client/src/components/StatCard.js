import React from 'react';
import { UserIcon, InteractionsIcon, GrowthIcon, TrendUp, TrendDown } from './Icons';

export default function StatCard({ label, value, trend, type }) {
  const Icon = type === 'followers' ? UserIcon : type === 'interactions' ? InteractionsIcon : GrowthIcon;
  const positive = typeof trend === 'number' ? trend >= 0 : null;
  
  // Format large numbers with commas
  const formatValue = (val) => {
    if (!val || val === '-') return '-';
    return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  return (
    <div className="rounded-xl border border-app bg-app-panel p-6 shadow-card" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
      {/* Header with icon and label */}
      <div className="mb-4 flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${positive ? 'bg-green-50' : 'bg-red-50'}`}>
          <Icon />
        </div>
        <span className="text-base font-semibold" style={{ color: 'var(--text)' }}>{label}</span>
      </div>
      
      {/* Main value */}
      <div className="mb-3">
        <div className="text-3xl font-bold tracking-tight" style={{ color: 'var(--text)' }}>
          {formatValue(value)}
        </div>
      </div>
      
      {/* Trend indicator */}
      {typeof trend === 'number' && (
        <div className="flex items-center gap-2">
          <div className={`flex h-6 w-6 items-center justify-center rounded-full ${positive ? 'bg-green-500' : 'bg-red-500'}`}>
            {positive ? <TrendUp size={12} color="#ffffff" /> : <TrendDown size={12} color="#ffffff" />}
          </div>
          <span className={`text-sm font-medium ${positive ? 'text-green-600' : 'text-red-500'}`}>
            {positive ? `+${trend}%` : `${trend}%`}
          </span>
          <span className="text-sm text-gray-500">
            {positive ? 'Increased Recently' : 'Decreased Recently'}
          </span>
        </div>
      )}
    </div>
  );
}


