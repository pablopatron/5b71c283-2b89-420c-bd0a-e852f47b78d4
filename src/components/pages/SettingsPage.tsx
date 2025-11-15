import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, CloudRain, Thermometer, AlertTriangle, Users, Home, Settings, BarChart, ChevronDown, Bell, LogOut, Shield, ChevronLeft, ChevronRight, User as UserIcon, Lock, Globe, Smartphone, Mail, Save, Camera } from 'lucide-react';
import { User } from '../../App';
interface SettingsPageProps {
  user: User;
  onLogout: () => void;
}
export const SettingsPage: React.FC<SettingsPageProps> = ({
  user,
  onLogout
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    name: user.name,
    email: user.email,
    phone: '+254 712 345 678',
    location: 'Nakuru County',
    farmSize: '5 acres',
    bio: 'Experienced maize and bean farmer'
  });
  const [notificationSettings, setNotificationSettings] = useState({
    emailAlerts: true,
    smsAlerts: true,
    pushNotifications: true,
    weatherUpdates: true,
    diseaseAlerts: true,
    communityUpdates: false,
    marketingEmails: false
  });
  const [preferences, setPreferences] = useState({
    language: 'en',
    units: 'metric',
    theme: 'light',
    timezone: 'Africa/Nairobi'
  });
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
  const handleLogout = () => {
    onLogout();
    navigate('/');
  };
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    // Save profile logic here
    alert('Profile updated successfully!');
  };
  const handleSaveNotifications = (e: React.FormEvent) => {
    e.preventDefault();
    // Save notification settings logic here
    alert('Notification settings updated successfully!');
  };
  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    // Save preferences logic here
    alert('Preferences updated successfully!');
  };
  const menuItems = [{
    path: '/dashboard',
    icon: Home,
    label: 'Dashboard'
  }, {
    path: '/disease-detection',
    icon: Leaf,
    label: 'Disease Detection'
  }, {
    path: '/iot-monitoring',
    icon: Thermometer,
    label: 'IoT Monitoring'
  }, {
    path: '/weather',
    icon: CloudRain,
    label: 'Weather Forecast'
  }, {
    path: '/alerts',
    icon: AlertTriangle,
    label: 'Alerts'
  }, {
    path: '/community',
    icon: Users,
    label: 'Community'
  }, {
    path: '/reports',
    icon: BarChart,
    label: 'Reports'
  }];
  return <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`bg-gradient-to-b from-green-800 to-green-900 text-white ${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 ease-in-out flex-shrink-0 shadow-xl relative`}>
        <div className="p-4 flex items-center justify-between border-b border-green-700">
          <div className={`flex items-center overflow-hidden transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
            <Leaf className="h-8 w-8 mr-3 flex-shrink-0" />
            <span className="text-xl font-bold whitespace-nowrap">
              AgriShield
            </span>
          </div>
          {!isSidebarOpen && <Leaf className="h-8 w-8 mx-auto" />}
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="absolute -right-3 top-20 bg-green-600 hover:bg-green-500 text-white rounded-full p-1.5 shadow-lg transition-all duration-200 hover:scale-110 z-10">
          {isSidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>
        <nav className="mt-6 px-2">
          {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = currentPath === item.path;
          return <button key={item.path} onClick={() => navigate(item.path)} className={`w-full flex items-center py-3 px-3 mb-1 rounded-lg transition-all duration-200 group relative ${isActive ? 'bg-green-700 shadow-md' : 'hover:bg-green-700/50'}`}>
                <Icon className={`h-5 w-5 flex-shrink-0 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                <span className={`ml-3 whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
                  {item.label}
                </span>
                {!isSidebarOpen && <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity duration-200">
                    {item.label}
                  </div>}
                {isActive && <div className="absolute right-2 w-1 h-6 bg-white rounded-full"></div>}
              </button>;
        })}
          {user.role === 'admin' && <>
              <div className="my-4 border-t border-green-700"></div>
              <button onClick={() => navigate('/admin')} className="w-full flex items-center py-3 px-3 mb-1 rounded-lg transition-all duration-200 group relative hover:bg-green-700/50">
                <Shield className="h-5 w-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
                <span className={`ml-3 whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
                  Admin Panel
                </span>
              </button>
            </>}
          <div className="my-4 border-t border-green-700"></div>
          <button onClick={() => navigate('/settings')} className={`w-full flex items-center py-3 px-3 mb-1 rounded-lg transition-all duration-200 group relative ${currentPath === '/settings' ? 'bg-green-700 shadow-md' : 'hover:bg-green-700/50'}`}>
            <Settings className="h-5 w-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
            <span className={`ml-3 whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
              Settings
            </span>
          </button>
        </nav>
      </div>
      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden overflow-y-auto">
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="px-4 py-3 flex items-center justify-between">
            <h1 className="text-xl font-semibold">Settings</h1>
            <div className="flex items-center space-x-4">
              <button onClick={() => navigate('/alerts')} className="p-2 relative hover:bg-gray-100 rounded-full transition-colors duration-200">
                <Bell className="h-6 w-6 text-gray-600" />
                <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
              </button>
              <div className="relative">
                <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center hover:bg-gray-100 rounded-lg p-2 transition-colors duration-200">
                  <img src={user.avatar} alt="User" className="h-8 w-8 rounded-full ring-2 ring-green-500" />
                  <div className="ml-2 text-left">
                    <div className="text-sm font-medium">{user.name}</div>
                    <div className="text-xs text-gray-500 capitalize">
                      {user.role}
                    </div>
                  </div>
                  <ChevronDown className="h-4 w-4 ml-2 text-gray-500" />
                </button>
                {showUserMenu && <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-10 border border-gray-200">
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center transition-colors duration-200">
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>}
              </div>
            </div>
          </div>
        </header>
        <main className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Settings Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow">
                <button onClick={() => setActiveTab('profile')} className={`w-full flex items-center px-6 py-4 border-b hover:bg-gray-50 transition-colors duration-200 ${activeTab === 'profile' ? 'bg-green-50 border-l-4 border-green-600' : ''}`}>
                  <UserIcon className="h-5 w-5 mr-3 text-gray-600" />
                  <span className="font-medium">Profile</span>
                </button>
                <button onClick={() => setActiveTab('notifications')} className={`w-full flex items-center px-6 py-4 border-b hover:bg-gray-50 transition-colors duration-200 ${activeTab === 'notifications' ? 'bg-green-50 border-l-4 border-green-600' : ''}`}>
                  <Bell className="h-5 w-5 mr-3 text-gray-600" />
                  <span className="font-medium">Notifications</span>
                </button>
                <button onClick={() => setActiveTab('preferences')} className={`w-full flex items-center px-6 py-4 border-b hover:bg-gray-50 transition-colors duration-200 ${activeTab === 'preferences' ? 'bg-green-50 border-l-4 border-green-600' : ''}`}>
                  <Globe className="h-5 w-5 mr-3 text-gray-600" />
                  <span className="font-medium">Preferences</span>
                </button>
                <button onClick={() => setActiveTab('security')} className={`w-full flex items-center px-6 py-4 hover:bg-gray-50 transition-colors duration-200 ${activeTab === 'security' ? 'bg-green-50 border-l-4 border-green-600' : ''}`}>
                  <Lock className="h-5 w-5 mr-3 text-gray-600" />
                  <span className="font-medium">Security</span>
                </button>
              </div>
            </div>
            {/* Settings Content */}
            <div className="lg:col-span-3">
              {/* Profile Tab */}
              {activeTab === 'profile' && <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>
                  <form onSubmit={handleSaveProfile}>
                    <div className="mb-6">
                      <div className="flex items-center">
                        <div className="relative">
                          <img src={user.avatar} alt="Profile" className="h-24 w-24 rounded-full" />
                          <button type="button" className="absolute bottom-0 right-0 bg-green-600 text-white p-2 rounded-full hover:bg-green-500">
                            <Camera className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="ml-6">
                          <h3 className="text-lg font-semibold">
                            Profile Picture
                          </h3>
                          <p className="text-sm text-gray-500">
                            Click the camera icon to update your photo
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name
                        </label>
                        <input type="text" value={profileData.name} onChange={e => setProfileData({
                      ...profileData,
                      name: e.target.value
                    })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input type="email" value={profileData.email} onChange={e => setProfileData({
                      ...profileData,
                      email: e.target.value
                    })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input type="tel" value={profileData.phone} onChange={e => setProfileData({
                      ...profileData,
                      phone: e.target.value
                    })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Location
                        </label>
                        <input type="text" value={profileData.location} onChange={e => setProfileData({
                      ...profileData,
                      location: e.target.value
                    })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Farm Size
                        </label>
                        <input type="text" value={profileData.farmSize} onChange={e => setProfileData({
                      ...profileData,
                      farmSize: e.target.value
                    })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                      </div>
                    </div>
                    <div className="mt-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bio
                      </label>
                      <textarea value={profileData.bio} onChange={e => setProfileData({
                    ...profileData,
                    bio: e.target.value
                  })} rows={4} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"></textarea>
                    </div>
                    <div className="mt-6 flex justify-end">
                      <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-500 flex items-center">
                        <Save className="h-5 w-5 mr-2" />
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>}
              {/* Notifications Tab */}
              {activeTab === 'notifications' && <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-2xl font-bold mb-6">
                    Notification Preferences
                  </h2>
                  <form onSubmit={handleSaveNotifications}>
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold mb-4">
                          Alert Channels
                        </h3>
                        <div className="space-y-4">
                          <label className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div className="flex items-center">
                              <Mail className="h-5 w-5 text-gray-600 mr-3" />
                              <div>
                                <p className="font-medium">Email Alerts</p>
                                <p className="text-sm text-gray-500">
                                  Receive alerts via email
                                </p>
                              </div>
                            </div>
                            <input type="checkbox" checked={notificationSettings.emailAlerts} onChange={e => setNotificationSettings({
                          ...notificationSettings,
                          emailAlerts: e.target.checked
                        })} className="h-5 w-5 text-green-600 rounded focus:ring-green-500" />
                          </label>
                          <label className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div className="flex items-center">
                              <Smartphone className="h-5 w-5 text-gray-600 mr-3" />
                              <div>
                                <p className="font-medium">SMS Alerts</p>
                                <p className="text-sm text-gray-500">
                                  Receive alerts via SMS
                                </p>
                              </div>
                            </div>
                            <input type="checkbox" checked={notificationSettings.smsAlerts} onChange={e => setNotificationSettings({
                          ...notificationSettings,
                          smsAlerts: e.target.checked
                        })} className="h-5 w-5 text-green-600 rounded focus:ring-green-500" />
                          </label>
                          <label className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div className="flex items-center">
                              <Bell className="h-5 w-5 text-gray-600 mr-3" />
                              <div>
                                <p className="font-medium">
                                  Push Notifications
                                </p>
                                <p className="text-sm text-gray-500">
                                  Receive push notifications on your device
                                </p>
                              </div>
                            </div>
                            <input type="checkbox" checked={notificationSettings.pushNotifications} onChange={e => setNotificationSettings({
                          ...notificationSettings,
                          pushNotifications: e.target.checked
                        })} className="h-5 w-5 text-green-600 rounded focus:ring-green-500" />
                          </label>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-4">
                          Alert Types
                        </h3>
                        <div className="space-y-4">
                          <label className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div>
                              <p className="font-medium">Weather Updates</p>
                              <p className="text-sm text-gray-500">
                                Get notified about weather changes
                              </p>
                            </div>
                            <input type="checkbox" checked={notificationSettings.weatherUpdates} onChange={e => setNotificationSettings({
                          ...notificationSettings,
                          weatherUpdates: e.target.checked
                        })} className="h-5 w-5 text-green-600 rounded focus:ring-green-500" />
                          </label>
                          <label className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div>
                              <p className="font-medium">Disease Alerts</p>
                              <p className="text-sm text-gray-500">
                                Get notified about crop diseases
                              </p>
                            </div>
                            <input type="checkbox" checked={notificationSettings.diseaseAlerts} onChange={e => setNotificationSettings({
                          ...notificationSettings,
                          diseaseAlerts: e.target.checked
                        })} className="h-5 w-5 text-green-600 rounded focus:ring-green-500" />
                          </label>
                          <label className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div>
                              <p className="font-medium">Community Updates</p>
                              <p className="text-sm text-gray-500">
                                Get notified about community posts
                              </p>
                            </div>
                            <input type="checkbox" checked={notificationSettings.communityUpdates} onChange={e => setNotificationSettings({
                          ...notificationSettings,
                          communityUpdates: e.target.checked
                        })} className="h-5 w-5 text-green-600 rounded focus:ring-green-500" />
                          </label>
                          <label className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <div>
                              <p className="font-medium">Marketing Emails</p>
                              <p className="text-sm text-gray-500">
                                Receive promotional content
                              </p>
                            </div>
                            <input type="checkbox" checked={notificationSettings.marketingEmails} onChange={e => setNotificationSettings({
                          ...notificationSettings,
                          marketingEmails: e.target.checked
                        })} className="h-5 w-5 text-green-600 rounded focus:ring-green-500" />
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 flex justify-end">
                      <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-500 flex items-center">
                        <Save className="h-5 w-5 mr-2" />
                        Save Preferences
                      </button>
                    </div>
                  </form>
                </div>}
              {/* Preferences Tab */}
              {activeTab === 'preferences' && <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-2xl font-bold mb-6">
                    Application Preferences
                  </h2>
                  <form onSubmit={handleSavePreferences}>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Language
                        </label>
                        <select value={preferences.language} onChange={e => setPreferences({
                      ...preferences,
                      language: e.target.value
                    })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                          <option value="en">English</option>
                          <option value="sw">Swahili</option>
                          <option value="ki">Kikuyu</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Units
                        </label>
                        <select value={preferences.units} onChange={e => setPreferences({
                      ...preferences,
                      units: e.target.value
                    })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                          <option value="metric">Metric (°C, km, kg)</option>
                          <option value="imperial">
                            Imperial (°F, miles, lbs)
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Theme
                        </label>
                        <select value={preferences.theme} onChange={e => setPreferences({
                      ...preferences,
                      theme: e.target.value
                    })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                          <option value="light">Light</option>
                          <option value="dark">Dark</option>
                          <option value="auto">Auto (System)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Timezone
                        </label>
                        <select value={preferences.timezone} onChange={e => setPreferences({
                      ...preferences,
                      timezone: e.target.value
                    })} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                          <option value="Africa/Nairobi">
                            Africa/Nairobi (EAT)
                          </option>
                          <option value="Africa/Kampala">
                            Africa/Kampala (EAT)
                          </option>
                          <option value="Africa/Dar_es_Salaam">
                            Africa/Dar es Salaam (EAT)
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="mt-6 flex justify-end">
                      <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-500 flex items-center">
                        <Save className="h-5 w-5 mr-2" />
                        Save Preferences
                      </button>
                    </div>
                  </form>
                </div>}
              {/* Security Tab */}
              {activeTab === 'security' && <div className="bg-white rounded-lg shadow p-6">
                  <h2 className="text-2xl font-bold mb-6">Security Settings</h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">
                        Change Password
                      </h3>
                      <form className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Current Password
                          </label>
                          <input type="password" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            New Password
                          </label>
                          <input type="password" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Confirm New Password
                          </label>
                          <input type="password" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                        </div>
                        <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-500">
                          Update Password
                        </button>
                      </form>
                    </div>
                    <div className="border-t pt-6">
                      <h3 className="text-lg font-semibold mb-4">
                        Two-Factor Authentication
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Add an extra layer of security to your account
                      </p>
                      <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-500">
                        Enable 2FA
                      </button>
                    </div>
                    <div className="border-t pt-6">
                      <h3 className="text-lg font-semibold mb-4 text-red-600">
                        Danger Zone
                      </h3>
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <p className="text-sm text-red-800 mb-3">
                          Once you delete your account, there is no going back.
                          Please be certain.
                        </p>
                        <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-500">
                          Delete Account
                        </button>
                      </div>
                    </div>
                  </div>
                </div>}
            </div>
          </div>
        </main>
      </div>
    </div>;
};