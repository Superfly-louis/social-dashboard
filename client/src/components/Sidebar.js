import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { DashboardIcon, AnalyticsIcon, SettingsIcon } from './Icons';
import { useUser } from '../contexts/UserContext';

export default function Sidebar({ isMobileOpen, setIsMobileOpen }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { avatar, username } = useUser();
  const items = [
    { to: '/dashboard', label: 'Dashboard', Icon: DashboardIcon },
    { to: '/reports', label: 'Analytics', Icon: AnalyticsIcon },
    { to: '/settings', label: 'Settings', Icon: SettingsIcon },
  ];

  const handleLinkClick = (e, path) => {
    // Prevent any default behavior that might interfere
    e.preventDefault();
    
    // Close mobile menu when a link is clicked
    if (setIsMobileOpen) {
      setIsMobileOpen(false);
    }
    
    // Navigate programmatically using React Router
    navigate(path);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 z-50 h-screen w-64 sm:w-60 shrink-0 p-3 backdrop-blur transition-transform duration-300 ease-in-out md:translate-x-0 ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      } md:block`} style={{fontFamily:'Syne, system-ui, sans-serif', background: 'var(--panel)', color: 'var(--text)', borderRight: '1px solid var(--border)'}}>
      {/* User Profile Section */}
      <div className="mb-6 flex items-center gap-3 px-2 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="flex-shrink-0">
          {avatar ? (
            <img 
              src={avatar} 
              alt="User Avatar" 
              className="h-10 w-10 rounded-full object-cover"
              style={{ border: '2px solid var(--border)' }}
            />
          ) : (
            <div className="h-10 w-10 rounded-full flex items-center justify-center" style={{ background: 'var(--border)' }}>
              <span className="text-xs font-bold" style={{fontFamily:'Syne, system-ui, sans-serif', color: 'var(--text)'}}>
                {username.charAt(1).toUpperCase()}
              </span>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold truncate" style={{fontFamily:'Syne, system-ui, sans-serif', color: 'var(--text)'}}>
            {username}
          </div>
          <div className="text-xs truncate" style={{fontFamily:'Syne, system-ui, sans-serif', color: 'var(--text)', opacity: 0.7}}>
            Social Media Manager
          </div>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {items.map(item => {
          const active = pathname === item.to;
          return (
            <Link 
              key={item.to} 
              to={item.to} 
              onClick={(e) => handleLinkClick(e, item.to)}
              className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm`} 
              style={active?{boxShadow:'inset 0 0 0 1px var(--brand-primary)', background: 'rgba(243, 193, 23, 0.15)', color: 'var(--text)'}:{ color: 'var(--text)'}}
            >
              <item.Icon active={active} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      </aside>
    </>
  );
}


