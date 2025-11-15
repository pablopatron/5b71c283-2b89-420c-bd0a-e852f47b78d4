import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, CloudRain, Thermometer, AlertTriangle, Users, Home, Settings, BarChart, Menu, X, ChevronDown, Bell, LogOut, Shield, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { User } from '../App';
import { WeatherWidget } from './dashboard/WeatherWidget';
import { AlertsWidget } from './dashboard/AlertsWidget';
import { CropHealthWidget } from './dashboard/CropHealthWidget';
import { SoilConditionsWidget } from './dashboard/SoilConditionsWidget';
import { CommunityUpdatesWidget } from './dashboard/CommunityUpdatesWidget';
interface DashboardProps {
  user: User;
  onLogout: () => void;
}
export const Dashboard: React.FC<DashboardProps> = ({
  user,
  onLogout
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  const handleLogout = () => {
    onLogout();
    navigate('/');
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
    path: '/ai-knowledge',
    icon: Sparkles,
    label: 'AI Knowledge'
  }, {
    path: '/reports',
    icon: BarChart,
    label: 'Reports'
  }];
  return <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`bg-gradient-to-b from-green-800 to-green-900 text-white ${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 ease-in-out flex-shrink-0 shadow-xl relative`}>
        {/* Header */}
        <div className="p-4 flex items-center justify-between border-b border-green-700">
          <div className={`flex items-center overflow-hidden transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
            <Leaf className="h-8 w-8 mr-3 flex-shrink-0" />
            <span className="text-xl font-bold whitespace-nowrap">
              AgriShield
            </span>
          </div>
          {!isSidebarOpen && <Leaf className="h-8 w-8 mx-auto" />}
        </div>
        {/* Toggle Button */}
        <button onClick={toggleSidebar} className="absolute -right-3 top-20 bg-green-600 hover:bg-green-500 text-white rounded-full p-1.5 shadow-lg transition-all duration-200 hover:scale-110 z-10">
          {isSidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>
        {/* Navigation */}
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
              <button onClick={() => navigate('/admin')} className={`w-full flex items-center py-3 px-3 mb-1 rounded-lg transition-all duration-200 group relative ${currentPath === '/admin' ? 'bg-green-700 shadow-md' : 'hover:bg-green-700/50'}`}>
                <Shield className={`h-5 w-5 flex-shrink-0 transition-transform duration-200 ${currentPath === '/admin' ? 'scale-110' : 'group-hover:scale-110'}`} />
                <span className={`ml-3 whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
                  Admin Panel
                </span>
                {!isSidebarOpen && <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity duration-200">
                    Admin Panel
                  </div>}
              </button>
            </>}
          <div className="my-4 border-t border-green-700"></div>
          <button onClick={() => navigate('/settings')} className={`w-full flex items-center py-3 px-3 mb-1 rounded-lg transition-all duration-200 group relative ${currentPath === '/settings' ? 'bg-green-700 shadow-md' : 'hover:bg-green-700/50'}`}>
            <Settings className={`h-5 w-5 flex-shrink-0 transition-transform duration-200 ${currentPath === '/settings' ? 'scale-110' : 'group-hover:scale-110'}`} />
            <span className={`ml-3 whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
              Settings
            </span>
            {!isSidebarOpen && <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity duration-200">
                Settings
              </div>}
          </button>
        </nav>
      </div>
      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden overflow-y-auto">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="px-4 py-3 flex items-center justify-between">
            <h1 className="text-xl font-semibold">Dashboard</h1>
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
                    <button onClick={() => {
                  setShowUserMenu(false);
                  navigate('/settings');
                }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center transition-colors duration-200">
                      <Settings className="h-4 w-4 mr-2" />
                      Settings
                    </button>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center transition-colors duration-200">
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>}
              </div>
            </div>
          </div>
        </header>
        {/* Dashboard Content */}
        <main className="p-6">
          {/* Overview Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">Farm Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="bg-green-100 rounded-full p-3">
                    <Leaf className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-500">
                      Crop Health
                    </h3>
                    <div className="flex items-center">
                      <span className="text-2xl font-bold">Good</span>
                      <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                        Healthy
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="bg-blue-100 rounded-full p-3">
                    <CloudRain className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-500">
                      Today's Weather
                    </h3>
                    <div className="flex items-center">
                      <span className="text-2xl font-bold">24°C</span>
                      <span className="ml-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                        Partly Cloudy
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="bg-amber-100 rounded-full p-3">
                    <Thermometer className="h-6 w-6 text-amber-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-500">
                      Soil Moisture
                    </h3>
                    <div className="flex items-center">
                      <span className="text-2xl font-bold">42%</span>
                      <span className="ml-2 bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full">
                        Optimal
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="bg-red-100 rounded-full p-3">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-500">
                      Alerts
                    </h3>
                    <div className="flex items-center">
                      <span className="text-2xl font-bold">2</span>
                      <span className="ml-2 bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                        Attention Needed
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Widgets Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <WeatherWidget />
            </div>
            <div>
              <AlertsWidget />
            </div>
            <div>
              <CropHealthWidget />
            </div>
            <div>
              <SoilConditionsWidget />
            </div>
            <div className="lg:col-span-1">
              <CommunityUpdatesWidget />
            </div>
          </div>
        </main>
      </div>
    </div>;
};