import React, { useState } from 'react';
import { LinkedInIcon, BellIcon, InboxIcon, GearIcon, PlusIcon, ChevronDownIcon, MenuIcon } from './Icons';
import { useUser } from '../contexts/UserContext';

export default function Header({ onMobileMenuToggle }) {
  const { avatar, username } = useUser();
  const [selectedAccount, setSelectedAccount] = useState({
    id: 1,
    platform: 'instagram',
    username: username,
    name: 'Databytes Ghana'
  });

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Update selectedAccount when username changes
  React.useEffect(() => {
    setSelectedAccount(prev => ({
      ...prev,
      username: username
    }));
  }, [username]);

  const socialAccounts = [
    { id: 1, platform: 'instagram', username: '@databytes_gh', name: 'Databytes Ghana' },
    { id: 2, platform: 'facebook', username: '@databytes_fb', name: 'Databytes Facebook' },
    { id: 3, platform: 'twitter', username: '@databytes_tw', name: 'Databytes Twitter' },
    { id: 4, platform: 'linkedin', username: '@databytes_li', name: 'Databytes LinkedIn' }
  ];

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'instagram':
        return <InstagramIcon />;
      case 'facebook':
        return <FacebookIcon />;
      case 'twitter':
        return <TwitterIcon />;
      case 'linkedin':
        return <LinkedInIcon />;
      default:
        return <LinkedInIcon />;
    }
  };

  const handleAccountSelect = (account) => {
    setSelectedAccount(account);
    setIsDropdownOpen(false);
  };

  const handleAddAccount = () => {
    // This would typically open a modal or navigate to add account page
    console.log('Add new account clicked');
    alert('Add new social media account functionality would open here');
  };

  return (
    <header className="flex items-center justify-between px-3 py-2 sm:px-4 sm:py-3 lg:px-6 lg:py-4 border-b border-app bg-app-panel" style={{ color: 'var(--text)' }}>
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Mobile Menu Button */}
        <button
          onClick={onMobileMenuToggle}
          className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors flex items-center justify-center"
          style={{ 
            background: 'transparent', 
            border: 'none', 
            cursor: 'pointer',
            minWidth: '44px',
            minHeight: '44px'
          }}
          aria-label="Toggle mobile menu"
        >
          <MenuIcon size={20} color="var(--text)" />
        </button>
        
        {/* Platform Icon - Hidden on very small screens */}
        <div className="hidden xs:block">
          {getPlatformIcon(selectedAccount.platform)}
        </div>
        
        {/* Account Handle - Responsive sizing */}
        <div className="flex-1 min-w-0">
          <AccountHandle 
            username={selectedAccount.username} 
            isOpen={isDropdownOpen}
            onToggle={() => setIsDropdownOpen(!isDropdownOpen)}
            onAddAccount={handleAddAccount}
            accounts={socialAccounts}
            selectedAccount={selectedAccount}
            onSelectAccount={handleAccountSelect}
            getPlatformIcon={getPlatformIcon}
          />
        </div>
      </div>
      
      {/* Right side - Responsive icon layout */}
      <div className="flex items-center gap-1 sm:gap-2 lg:gap-3">
        {/* Avatar - Always visible */}
        <AvatarBadge label="DATABYTES" avatar={avatar} />
        
        {/* Icons - Hide some on mobile */}
        <IconBadge className="hidden sm:flex"><BellIcon /></IconBadge>
        <IconBadge className="hidden sm:flex"><InboxIcon /></IconBadge>
        <IconBadge><GearIcon /></IconBadge>
      </div>
    </header>
  );
}

function IconBadge({ children, className = "" }) {
  return (
    <span className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-primary flex items-center justify-center shadow-inner ${className}`} style={{ boxShadow: 'inset 0 0 0 2px var(--border)' }}>
      {children}
    </span>
  );
}

function AccountHandle({ username, isOpen, onToggle, onAddAccount, accounts, selectedAccount, onSelectAccount, getPlatformIcon }) {
  return (
    <div className="relative">
      <div className="inline-flex items-center gap-1 sm:gap-2 bg-app-panel border border-app rounded-lg px-2 py-1 sm:px-3 sm:py-2">
        <span className="text-xs sm:text-sm font-medium truncate max-w-20 sm:max-w-none" style={{ color: 'var(--text)' }}>{username}</span>
        <button 
          onClick={onToggle}
          className="p-1 rounded hover:bg-gray-100 transition-colors"
          style={{ 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease'
          }}
        >
          <ChevronDownIcon size={12} color="#6b7280" />
        </button>
        <button 
          onClick={onAddAccount}
          className="hidden sm:inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-primary hover:opacity-90 transition-opacity"
          style={{ 
            boxShadow: 'inset 0 0 0 2px var(--border)',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          <PlusIcon size={12} color="#6b7280" />
        </button>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--panel)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          zIndex: 50,
          marginTop: '4px',
          overflow: 'hidden'
        }}>
          {accounts.map((account) => (
            <button
              key={account.id}
              onClick={() => onSelectAccount(account)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: 'none',
                background: selectedAccount.id === account.id ? 'rgba(243, 193, 23, 0.15)' : 'transparent',
                color: 'var(--text)',
                fontSize: '14px',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                if (selectedAccount.id !== account.id) {
                  e.target.style.backgroundColor = 'rgba(0,0,0,0.05)';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedAccount.id !== account.id) {
                  e.target.style.backgroundColor = 'transparent';
                }
              }}
            >
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '4px',
                background: getPlatformColor(account.platform),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {getPlatformIcon(account.platform)}
              </div>
              <div>
                <div style={{ fontWeight: selectedAccount.id === account.id ? '600' : '400' }}>
                  {account.username}
                </div>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                  {account.name}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Helper function to get platform colors
const getPlatformColor = (platform) => {
  switch (platform) {
    case 'instagram':
      return 'linear-gradient(45deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)';
    case 'facebook':
      return '#1877f2';
    case 'twitter':
      return '#1da1f2';
    case 'linkedin':
      return '#0077b5';
    default:
      return '#6b7280';
  }
};

// Social Media Icons
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
  </svg>
);

function AvatarBadge({ label, avatar }) {
  return (
    <span className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-app-panel shadow-inner overflow-hidden" style={{ boxShadow: '0 0 0 2px var(--border) inset' }}>
      {avatar ? (
        <img 
          src={avatar} 
          alt="User Avatar" 
          className="w-full h-full object-cover rounded-full"
        />
      ) : (
        <span className="text-xs font-bold px-1 py-0.5 rounded" style={{ color: 'var(--brand-primary)', background: 'var(--text)' }}>{label}</span>
      )}
    </span>
  );
}


