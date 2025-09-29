import React from 'react';
import { BellIcon } from './Icons';

export default function Navbar({ title = 'Dashboard' }) {
  return (
    <header className="w-full border-b border-gray-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center rounded-md bg-[color:var(--brand-primary)] p-2 shadow">
            <span className="text-xs font-bold tracking-wide text-gray-900">DATABYTES</span>
          </div>
          <h1 className="text-base font-semibold text-gray-800 sm:text-lg">{title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <input placeholder="Search" className="hidden rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700 outline-none focus:border-[color:var(--brand-primary)] focus:ring-1 focus:ring-[color:var(--brand-primary)] sm:block" />
          <button className="inline-flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-inset ring-gray-200 bg-white">
            <BellIcon />
          </button>
        </div>
      </div>
    </header>
  );
}


