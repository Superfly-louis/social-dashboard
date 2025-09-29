import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import UploadAvatar from '../components/UploadAvatar';
import IntegrationsPage from './Settings/Integrations';
import SystemSettings from './Settings/system.tsx';
import { useUser } from '../contexts/UserContext';

export default function Settings() {
  const tabs = ['Account Setting', 'Security', 'Notifications', 'Appearance', 'Integrations', 'Systems'];
  const [active, setActive] = React.useState('Account Setting');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const navigate = useNavigate();
  const { avatar, username, updateAvatar, updateUsername, isTwoFactorEnabled, setTwoFactorEnabled, deleteAccount, isEmailNotificationsEnabled, isPushNotificationsEnabled, setEmailNotificationsEnabled, setPushNotificationsEnabled, theme, updateTheme } = useUser();
  const [selectedFile, setSelectedFile] = React.useState(null);
  const [isSaving, setIsSaving] = React.useState(false);
  const [formData, setFormData] = React.useState({
    username: username,
    email: '',
    phone: ''
  });

  // Country calling codes (partial list; extend as needed)
  const countryCodes = React.useMemo(() => ([
    { code: '+1', label: 'United States (+1)' },
    { code: '+1', label: 'Canada (+1)' },
    { code: '+44', label: 'United Kingdom (+44)' },
    { code: '+233', label: 'Ghana (+233)' },
    { code: '+234', label: 'Nigeria (+234)' },
    { code: '+254', label: 'Kenya (+254)' },
    { code: '+27', label: 'South Africa (+27)' },
    { code: '+91', label: 'India (+91)' },
    { code: '+49', label: 'Germany (+49)' },
    { code: '+33', label: 'France (+33)' },
    { code: '+61', label: 'Australia (+61)' },
    { code: '+65', label: 'Singapore (+65)' },
    { code: '+971', label: 'United Arab Emirates (+971)' },
    { code: '+86', label: 'China (+86)' },
    { code: '+81', label: 'Japan (+81)' },
  ]), []);

  const [countryCode, setCountryCode] = React.useState('+233');

  const [errors, setErrors] = React.useState({
    email: '',
    phone: ''
  });

  // Update form data when username changes
  React.useEffect(() => {
    setFormData(prev => ({
      ...prev,
      username: username
    }));
  }, [username]);

  const handleSave = async () => {
    // Validate email before saving
    if (formData.email && !validateEmail(formData.email)) {
      setErrors(prev => ({
        ...prev,
        email: 'Please enter a valid email address'
      }));
      return;
    }

    // Validate phone before saving
    if (formData.phone && !validatePhone(formData.phone)) {
      setErrors(prev => ({
        ...prev,
        phone: 'Please enter a valid Ghana phone number (e.g., 0241234567)'
      }));
      return;
    }

    setIsSaving(true);
    try {
      if (selectedFile) {
        // Convert file to base64 for storage
        const reader = new FileReader();
        reader.onload = (e) => {
          updateAvatar(e.target.result);
          setSelectedFile(null);
        };
        reader.readAsDataURL(selectedFile);
      }
      
      // Update username if changed
      if (formData.username !== username) {
        updateUsername(formData.username);
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Profile updated successfully!');
    } catch (error) {
      alert('Error saving profile: ' + error.message);
    } finally {
      setIsSaving(false);
    }
  };
  
  const handleToggle2FA = () => {
    setTwoFactorEnabled(!isTwoFactorEnabled);
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm('Are you sure you want to delete your account? This action cannot be undone.');
    if (!confirmed) return;
    try {
      await deleteAccount();
      alert('Your account has been deleted.');
      navigate('/dashboard');
    } catch (err) {
      alert('Failed to delete account: ' + (err?.message || 'Unknown error'));
    }
  };

  const handleSaveNotifications = async () => {
    // Preferences are already persisted on toggle; simulate save for UX consistency
    await new Promise(resolve => setTimeout(resolve, 400));
    alert('Notification preferences saved');
  };

  const handleSaveAppearance = async () => {
    await new Promise(resolve => setTimeout(resolve, 400));
    alert('Appearance settings saved');
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    // Remove spaces and validate Ghana phone number format
    const cleanPhone = phone.replace(/\s/g, '');
    const phoneRegex = /^(\+233|0)?[2-9][0-9]{8}$/;
    return phoneRegex.test(cleanPhone) || cleanPhone === '';
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Validate email in real-time
    if (name === 'email') {
      if (value && !validateEmail(value)) {
        setErrors(prev => ({
          ...prev,
          email: 'Please enter a valid email address'
        }));
      } else {
        setErrors(prev => ({
          ...prev,
          email: ''
        }));
      }
    }

    // Validate phone in real-time
    if (name === 'phone') {
      if (value && !validatePhone(value)) {
        setErrors(prev => ({
          ...prev,
          phone: 'Please enter a valid Ghana phone number (e.g., 0241234567)'
        }));
      } else {
        setErrors(prev => ({
          ...prev,
          phone: ''
        }));
      }
    }
  };
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      <Sidebar isMobileOpen={isMobileMenuOpen} setIsMobileOpen={setIsMobileMenuOpen} />
      <div className="flex min-h-screen flex-1 flex-col md:ml-60">
        <Header onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        <main className="flex-1 p-3 sm:p-4 lg:p-6" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
            <div className="mb-3 flex flex-wrap gap-2 sm:gap-3 border-b pb-2 text-xs sm:text-sm overflow-x-auto" style={{ borderColor: 'var(--border)', color: 'var(--text)', opacity: 0.8 }}>
              {tabs.map(t => (
                <button key={t} onClick={() => setActive(t)} className={`pb-2 whitespace-nowrap ${active===t?'text-gray-900':''}`} style={active===t?{boxShadow:'inset 0 -2px 0 0 var(--brand-primary)'}:undefined}>{t}</button>
              ))}
            </div>

            <section className="rounded-lg border border-app bg-app-panel p-3 shadow-card">
              {active === 'Account Setting' && (
                <div>
                  <h3 className="mb-6 text-lg font-semibold text-gray-800" style={{fontFamily:'Syne, system-ui, sans-serif'}}>Profile Settings</h3>
                  
                  {/* Profile Picture Section */}
                  <div className="mb-8">
                    <UploadAvatar onChange={setSelectedFile} currentAvatar={avatar} />
                  </div>

                  {/* Input Fields Grid */}
                  <div className="mb-8 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
                    {/* Username */}
                    <div>
                      <label className="block mb-2 text-sm font-medium" style={{fontFamily:'Syne, system-ui, sans-serif', color: 'var(--text)'}}>Username</label>
                      <input 
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border px-4 py-3 text-sm placeholder-gray-500 focus:border-[color:var(--brand-primary)] focus:outline-none focus:ring-1 focus:ring-[color:var(--brand-primary)]" 
                        style={{fontFamily:'Syne, system-ui, sans-serif', background: 'var(--panel)', color: 'var(--text)', borderColor: 'var(--border)'}} 
                        placeholder="Please enter your username" 
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block mb-2 text-sm font-medium" style={{fontFamily:'Syne, system-ui, sans-serif', color: 'var(--text)'}}>E-mail</label>
                      <input 
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full rounded-lg border px-4 py-3 text-sm placeholder-gray-500 focus:outline-none focus:ring-1 ${
                          errors.email 
                            ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-500' 
                            : ''
                        }`}
                        placeholder="Please enter your e-mail" 
                        style={{fontFamily:'Syne, system-ui, sans-serif', background: 'var(--panel)', color: 'var(--text)', borderColor: 'var(--border)'}}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div className="lg:col-span-2">
                      <label className="block mb-2 text-sm font-medium" style={{fontFamily:'Syne, system-ui, sans-serif', color: 'var(--text)'}}>Phone Number</label>
                      <div className="flex">
                        <div className="flex-shrink-0">
                          <select
                            value={countryCode}
                            onChange={(e) => setCountryCode(e.target.value)}
                            className={`inline-flex items-center px-4 py-3 rounded-l-lg border border-r-0 text-sm focus:outline-none focus:ring-1 ${
                              errors.phone
                                ? 'border-red-300 bg-red-50 text-red-700 focus:border-red-500 focus:ring-red-500'
                                : ''
                            }`}
                            style={{fontFamily:'Syne, system-ui, sans-serif', background: 'var(--panel)', color: 'var(--text)', borderColor: 'var(--border)'}}
                            aria-label="Country code"
                          >
                            {countryCodes.map((c) => (
                              <option key={c.label + c.code} value={c.code}>{c.label}</option>
                            ))}
                          </select>
                        </div>
                        <input 
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`flex-1 rounded-r-lg border px-4 py-3 text-sm placeholder-gray-500 focus:outline-none focus:ring-1 ${
                            errors.phone 
                              ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-500' 
                              : ''
                          }`}
                          placeholder="0241234567" 
                          style={{fontFamily:'Syne, system-ui, sans-serif', background: 'var(--panel)', color: 'var(--text)', borderColor: 'var(--border)'}}
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-4">
                    <button 
                      className="w-full sm:w-auto bg-[color:var(--brand-primary)] text-gray-900 px-6 py-3 rounded-lg font-medium text-sm hover:bg-[color:var(--brand-primary)]/90 transition-colors"
                      style={{fontFamily:'Syne, system-ui, sans-serif'}}
                    >
                      Change Password
                    </button>
                    
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <button 
                        onClick={handleSave}
                        disabled={isSaving}
                        className="w-full sm:w-auto bg-[color:var(--brand-primary)] text-gray-900 px-6 py-3 rounded-lg font-medium text-sm hover:bg-[color:var(--brand-primary)]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{fontFamily:'Syne, system-ui, sans-serif'}}
                      >
                        {isSaving ? 'Saving...' : 'Save'}
                      </button>
                      <button 
                        className="w-full sm:w-auto px-6 py-3 rounded-lg font-medium text-sm transition-colors"
                        style={{fontFamily:'Syne, system-ui, sans-serif', color: 'var(--text)'}}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {active !== 'Account Setting' && (
                <div>
                  {active === 'Security' && (
                    <div>
                      <h3 className="mb-6 text-lg font-semibold text-gray-800" style={{fontFamily:'Syne, system-ui, sans-serif'}}>Security</h3>
                      <div className="space-y-6">
                        <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                          <div>
                            <div className="text-sm font-medium text-gray-800" style={{fontFamily:'Syne, system-ui, sans-serif'}}>Two-Factor Authentication</div>
                            <div className="text-xs text-gray-500">Add an extra layer of security to your account.</div>
                          </div>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={isTwoFactorEnabled}
                            onClick={handleToggle2FA}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isTwoFactorEnabled ? 'bg-green-500' : 'bg-gray-300'}`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isTwoFactorEnabled ? 'translate-x-6' : 'translate-x-1'}`}
                            />
                          </button>
                        </div>

                        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
                          <div className="mb-2 text-sm font-semibold text-red-700" style={{fontFamily:'Syne, system-ui, sans-serif'}}>Danger Zone</div>
                          <p className="mb-3 text-xs text-red-700">Deleting your account is permanent and cannot be undone.</p>
                          <button
                            type="button"
                            onClick={handleDeleteAccount}
                            className="w-full sm:w-auto rounded-lg bg-red-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-red-700"
                            style={{fontFamily:'Syne, system-ui, sans-serif'}}
                          >
                            Delete Account
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  {active !== 'Security' && (
                <div className="text-sm text-gray-500">{active} content placeholder</div>
                  )}
                </div>
              )}

              {active === 'Notifications' && (
                <div>
                  <h3 className="mb-6 text-lg font-semibold text-gray-800" style={{fontFamily:'Syne, system-ui, sans-serif'}}>Notifications</h3>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                      <div>
                        <div className="text-sm font-medium text-gray-800" style={{fontFamily:'Syne, system-ui, sans-serif'}}>Email Notifications</div>
                        <div className="text-xs text-gray-500">Receive updates via email.</div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isEmailNotificationsEnabled}
                        onClick={() => setEmailNotificationsEnabled(!isEmailNotificationsEnabled)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isEmailNotificationsEnabled ? 'bg-green-500' : 'bg-gray-300'}`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isEmailNotificationsEnabled ? 'translate-x-6' : 'translate-x-1'}`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                      <div>
                        <div className="text-sm font-medium text-gray-800" style={{fontFamily:'Syne, system-ui, sans-serif'}}>Push Notifications</div>
                        <div className="text-xs text-gray-500">Get alerts on your device.</div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isPushNotificationsEnabled}
                        onClick={() => setPushNotificationsEnabled(!isPushNotificationsEnabled)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isPushNotificationsEnabled ? 'bg-green-500' : 'bg-gray-300'}`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isPushNotificationsEnabled ? 'translate-x-6' : 'translate-x-1'}`}
                        />
                      </button>
                    </div>

                    <div>
                      <button 
                        type="button"
                        onClick={handleSaveNotifications}
                        className="w-full sm:w-auto bg-[color:var(--brand-primary)] text-gray-900 px-6 py-3 rounded-lg font-medium text-sm hover:bg-[color:var(--brand-primary)]/90 transition-colors"
                        style={{fontFamily:'Syne, system-ui, sans-serif'}}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {active === 'Integrations' && (
                <IntegrationsPage />
              )}

              {active === 'Systems' && (
                <SystemSettings />
              )}

              {active === 'Appearance' && (
                <div>
                  <h3 className="mb-6 text-lg font-semibold text-gray-800" style={{fontFamily:'Syne, system-ui, sans-serif'}}>Appearance</h3>
                  <div className="space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-4 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={theme === 'light'}
                          onChange={() => updateTheme('light')}
                          aria-label="Select light theme"
                        />
                        <span className="text-sm text-gray-800" style={{fontFamily:'Syne, system-ui, sans-serif'}}>Light theme</span>
                      </label>

                      <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-4 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={theme === 'dark'}
                          onChange={() => updateTheme('dark')}
                          aria-label="Select dark theme"
                        />
                        <span className="text-sm text-gray-800" style={{fontFamily:'Syne, system-ui, sans-serif'}}>Dark theme</span>
                      </label>
                    </div>

                    <div>
                      <div className="mb-2 text-xs text-gray-500">Preview</div>
                      <div className={`rounded-lg border p-4 ${theme === 'dark' ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
                        <div className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-100' : 'text-gray-800'}`} style={{fontFamily:'Syne, system-ui, sans-serif'}}>
                          {theme === 'dark' ? 'Dark theme preview' : 'Light theme preview'}
                        </div>
                        <div className="mt-3 flex gap-3">
                          <div className={`h-8 w-20 rounded ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'}`} />
                          <div className={`h-8 w-32 rounded ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'}`} />
                          <div className={`h-8 w-16 rounded ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'}`} />
                        </div>
                      </div>
                    </div>

                    <div>
                      <button 
                        type="button"
                        onClick={handleSaveAppearance}
                        className="w-full sm:w-auto bg-[color:var(--brand-primary)] text-gray-900 px-6 py-3 rounded-lg font-medium text-sm hover:bg-[color:var(--brand-primary)]/90 transition-colors"
                        style={{fontFamily:'Syne, system-ui, sans-serif'}}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </section>
        </main>
      </div>
    </div>
  );
}



