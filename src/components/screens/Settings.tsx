import React, { useState } from 'react';
import { User, Bell, Shield, Palette, Globe, Save, Eye, EyeOff } from 'lucide-react';
import { Button } from '../ui/button';
import { Select } from '../ui/select';
import { Checkbox } from '../ui/Checkbox';

const Settings: React.FC = () => {
  const [profile, setProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@xlbyte.com',
    phone: '+1 (555) 123-4567',
    timezone: 'UTC-5',
    language: 'en'
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyReports: true,
    systemAlerts: true
  });

  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: '30',
    showPassword: false
  });

  const [appearance, setAppearance] = useState({
    theme: 'light',
    compactMode: false,
    showAnimations: true
  });

  const timezoneOptions = [
    { value: 'UTC-8', label: 'Pacific Time (UTC-8)' },
    { value: 'UTC-5', label: 'Eastern Time (UTC-5)' },
    { value: 'UTC+0', label: 'Greenwich Mean Time (UTC+0)' },
    { value: 'UTC+1', label: 'Central European Time (UTC+1)' },
    { value: 'UTC+5:30', label: 'India Standard Time (UTC+5:30)' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
    { value: 'zh', label: 'Chinese' }
  ];

  const themeOptions = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'auto', label: 'Auto' }
  ];

  const sessionTimeoutOptions = [
    { value: '15', label: '15 minutes' },
    { value: '30', label: '30 minutes' },
    { value: '60', label: '1 hour' },
    { value: '120', label: '2 hours' },
    { value: '480', label: '8 hours' }
  ];

  const handleSave = () => {
    console.log('Settings saved:', { profile, notifications, security, appearance });
    // Add save logic here
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account preferences and application settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Settings */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
          <div className="flex items-center mb-6">
            <User className="w-5 h-5 text-blue-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Profile Information</h2>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input
                  type="text"
                  value={profile.firstName}
                  onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  value={profile.lastName}
                  onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
          <div className="flex items-center mb-6">
            <Bell className="w-5 h-5 text-green-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
          </div>
          
          <div className="space-y-4">
            <Checkbox
              label="Email Notifications"
              checked={notifications.emailNotifications}
              onChange={(checked) => setNotifications({ ...notifications, emailNotifications: checked })}
            />
            <Checkbox
              label="Push Notifications"
              checked={notifications.pushNotifications}
              onChange={(checked) => setNotifications({ ...notifications, pushNotifications: checked })}
            />
            <Checkbox
              label="Weekly Reports"
              checked={notifications.weeklyReports}
              onChange={(checked) => setNotifications({ ...notifications, weeklyReports: checked })}
            />
            <Checkbox
              label="System Alerts"
              checked={notifications.systemAlerts}
              onChange={(checked) => setNotifications({ ...notifications, systemAlerts: checked })}
            />
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
          <div className="flex items-center mb-6">
            <Shield className="w-5 h-5 text-red-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Security</h2>
          </div>
          
          <div className="space-y-4">
            <Checkbox
              label="Enable Two-Factor Authentication"
              checked={security.twoFactorAuth}
              onChange={(checked) => setSecurity({ ...security, twoFactorAuth: checked })}
            />
            
            <div>
              <Select
                label="Session Timeout"
                value={security.sessionTimeout}
                onChange={(value) => setSecurity({ ...security, sessionTimeout: value })}
                options={sessionTimeoutOptions}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Change Password</label>
              <div className="relative">
                <input
                  type={security.showPassword ? 'text' : 'password'}
                  placeholder="Enter new password"
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setSecurity({ ...security, showPassword: !security.showPassword })}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {security.showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Appearance & Localization */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
          <div className="flex items-center mb-6">
            <Palette className="w-5 h-5 text-purple-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">Appearance & Localization</h2>
          </div>
          
          <div className="space-y-4">
            <Select
              label="Theme"
              value={appearance.theme}
              onChange={(value) => setAppearance({ ...appearance, theme: value })}
              options={themeOptions}
            />
            
            <Select
              label="Timezone"
              value={profile.timezone}
              onChange={(value) => setProfile({ ...profile, timezone: value })}
              options={timezoneOptions}
            />
            
            <Select
              label="Language"
              value={profile.language}
              onChange={(value) => setProfile({ ...profile, language: value })}
              options={languageOptions}
            />
            
            <Checkbox
              label="Compact Mode"
              checked={appearance.compactMode}
              onChange={(checked) => setAppearance({ ...appearance, compactMode: checked })}
            />
            
            <Checkbox
              label="Show Animations"
              checked={appearance.showAnimations}
              onChange={(checked) => setAppearance({ ...appearance, showAnimations: checked })}
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} className="flex items-center gap-2">
          <Save className="w-4 h-4" />
          Save Settings
        </Button>
      </div>
    </div>
  );
};

export default Settings;