import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [avatar, setAvatar] = useState(null);
  const [username, setUsername] = useState('@databytes_gh');
  const [isTwoFactorEnabled, setIsTwoFactorEnabled] = useState(false);
  const [isEmailNotificationsEnabled, setIsEmailNotificationsEnabled] = useState(true);
  const [isPushNotificationsEnabled, setIsPushNotificationsEnabled] = useState(false);
  const [theme, setTheme] = useState('light');

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedAvatar = localStorage.getItem('userAvatar');
    const savedUsername = localStorage.getItem('userUsername');
    const savedTwoFactor = localStorage.getItem('user2FA');
    const savedEmailNotif = localStorage.getItem('userEmailNotif');
    const savedPushNotif = localStorage.getItem('userPushNotif');
    const savedTheme = localStorage.getItem('userTheme');
    
    if (savedAvatar) {
      setAvatar(savedAvatar);
    }
    if (savedUsername) {
      setUsername(savedUsername);
    }
    if (savedTwoFactor) {
      setIsTwoFactorEnabled(savedTwoFactor === 'true');
    }
    if (savedEmailNotif) {
      setIsEmailNotificationsEnabled(savedEmailNotif === 'true');
    }
    if (savedPushNotif) {
      setIsPushNotificationsEnabled(savedPushNotif === 'true');
    }
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
    }
  }, []);

  // Save avatar to localStorage whenever it changes
  const updateAvatar = (newAvatar) => {
    setAvatar(newAvatar);
    if (newAvatar) {
      localStorage.setItem('userAvatar', newAvatar);
    } else {
      localStorage.removeItem('userAvatar');
    }
  };

  // Save username to localStorage whenever it changes
  const updateUsername = (newUsername) => {
    setUsername(newUsername);
    if (newUsername) {
      localStorage.setItem('userUsername', newUsername);
    } else {
      localStorage.removeItem('userUsername');
    }
  };

  // Toggle Two-Factor Authentication status and persist
  const setTwoFactorEnabled = (enabled) => {
    setIsTwoFactorEnabled(enabled);
    localStorage.setItem('user2FA', String(enabled));
  };

  // Notification preferences with persistence
  const setEmailNotificationsEnabled = (enabled) => {
    setIsEmailNotificationsEnabled(enabled);
    localStorage.setItem('userEmailNotif', String(enabled));
  };

  const setPushNotificationsEnabled = (enabled) => {
    setIsPushNotificationsEnabled(enabled);
    localStorage.setItem('userPushNotif', String(enabled));
  };

  // Theme preference with persistence
  const updateTheme = (nextTheme) => {
    const normalized = nextTheme === 'dark' ? 'dark' : 'light';
    setTheme(normalized);
    localStorage.setItem('userTheme', normalized);
  };

  // Simulated account deletion: clear local storage and basic in-memory state
  const deleteAccount = async () => {
    // Placeholder for API call; keep UI responsive
    await new Promise(resolve => setTimeout(resolve, 400));
    localStorage.removeItem('userAvatar');
    localStorage.removeItem('userUsername');
    localStorage.removeItem('user2FA');
    localStorage.removeItem('userEmailNotif');
    localStorage.removeItem('userPushNotif');
    localStorage.removeItem('userTheme');
    setAvatar(null);
    setUsername('');
    setIsTwoFactorEnabled(false);
    setIsEmailNotificationsEnabled(true);
    setIsPushNotificationsEnabled(false);
    setTheme('light');
  };

  const value = {
    avatar,
    username,
    isTwoFactorEnabled,
    isEmailNotificationsEnabled,
    isPushNotificationsEnabled,
    theme,
    updateAvatar,
    updateUsername,
    setTwoFactorEnabled,
    setEmailNotificationsEnabled,
    setPushNotificationsEnabled,
    updateTheme,
    deleteAccount,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};



