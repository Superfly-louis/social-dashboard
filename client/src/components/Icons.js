import React from 'react';

function makeIcon(path, { viewBox = '0 0 24 24' } = {}) {
  return function Icon({ size = 18, color = 'currentColor', active = false, className = '' }) {
    const stroke = active ? '#111827' : color;
    return (
      <svg className={className} width={size} height={size} viewBox={viewBox} fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {path}
      </svg>
    );
  };
}

export const DashboardIcon = makeIcon(
  <>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
  </>
);

export const AnalyticsIcon = makeIcon(
  <>
    <path d="M3 20h18" />
    <path d="M7 16v-6" />
    <path d="M12 16V8" />
    <path d="M17 16v-3" />
  </>
);

export const SettingsIcon = makeIcon(
  <>
    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.05.05a2 2 0 1 1-2.83 2.83l-.05-.05A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .32 1.7 1.7 0 0 0-.84 1.47V21a2 2 0 1 1-4 0v-.05A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.88-.34l-.05.05a2 2 0 1 1-2.83-2.83l.05-.05A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.32-1 1.7 1.7 0 0 0-1.47-.84H2a2 2 0 1 1 0-4h.05A1.7 1.7 0 0 0 4.6 7a1.7 1.7 0 0 0 .34-1.88l-.05-.05A2 2 0 1 1 7.72 2.2l.05.05A1.7 1.7 0 0 0 9 4.6c.3 0 .67-.1 1-.32.44-.28.77-.75.84-1.28V3a2 2 0 1 1 4 0v.05c.01.53.35 1 .84 1.28.33.21.7.32 1 .32.63 0 1.21-.25 1.6-.65l.05-.05a2 2 0 1 1 2.83 2.83l-.05.05c-.4.38-.65.96-.65 1.6 0 .3.1.67.32 1 .28.44.75.77 1.28.84H21a2 2 0 1 1 0 4h-.05c-.53.01-1 .35-1.28.84-.21.33-.32.7-.32 1Z" />
  </>
);

export const LinkedInIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" aria-hidden>
    <circle cx="12" cy="12" r="12" fill="#ffffff" />
    <rect x="4" y="4" width="16" height="16" rx="4" fill="#0A66C2" />
  </svg>
);

export const BellIcon = makeIcon(
  <>
    <path d="M15 17h5l-1.4-1.4A6.5 6.5 0 0 1 17 10.5V9a5 5 0 1 0-10 0v1.5a6.5 6.5 0 0 1-1.6 5.1L4 17h5" />
    <path d="M9 17a3 3 0 0 0 6 0" />
  </>
);

export const InboxIcon = makeIcon(
  <>
    <path d="M3 7h18l-2 10H5L3 7Z" />
    <path d="M3 13h6a3 3 0 0 0 6 0h6" />
  </>
);

export const GearIcon = SettingsIcon;

export const PlusIcon = makeIcon(
  <>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </>
);

export const ChevronDownIcon = makeIcon(
  <>
    <path d="M6 9l6 6 6-6" />
  </>
);

// Extra icons used by StatCard
export const UserIcon = makeIcon(
  <>
    <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
    <path d="M20 21a8 8 0 1 0-16 0" />
  </>
);

export const InteractionsIcon = makeIcon(
  <>
    <path d="M21 15a4 4 0 0 0-4-4H7a4 4 0 1 0 0 8h1v3l4-3h5a4 4 0 0 0 4-4Z" />
  </>
);

export const GrowthIcon = makeIcon(
  <>
    <path d="M3 17l6-6 4 4 6-8" />
    <path d="M18 7h3v3" />
  </>
);

export const TrendUp = makeIcon(
  <>
    <path d="M5 12l5 5L20 7" strokeWidth="2" />
  </>
);

export const TrendDown = makeIcon(
  <>
    <path d="M19 12l-5-5L4 17" strokeWidth="2" />
  </>
);

export const MenuIcon = makeIcon(
  <>
    <path d="M3 6h18" />
    <path d="M3 12h18" />
    <path d="M3 18h18" />
  </>
);

export const CloseIcon = makeIcon(
  <>
    <path d="M18 6L6 18" />
    <path d="M6 6l12 12" />
  </>
);
