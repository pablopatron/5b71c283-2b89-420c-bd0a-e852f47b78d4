import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Leaf, Database, Settings, Shield, LogOut, ChevronDown, ChevronLeft, ChevronRight, Home } from 'lucide-react';
import { User } from '../../App';
import { UserManagement } from './UserManagement';
import { FarmManagement } from './FarmManagement';
import { SensorManagement } from './SensorManagement';
import { SystemSettings } from './SystemSettings';
interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}
export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  user,
  onLogout
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [activeTab, setActiveTab] = useState('users');
  const navigate = useNavigate();
  const handleLogout = () => {
    onLogout();
    navigate('/');
  };
  const menuItems = [{
    id: 'users',
    icon: Users,
    label: 'User Management'
  }, {
    id: 'farms',
    icon: Leaf,
    label: 'Farm Management'
  }, {
    id: 'sensors',
    icon: Database,
    label: 'Sensor Management'
  }, {
    id: 'settings',
    icon: Settings,
    label: 'System Settings'
  }];
  return <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`bg-gradient-to-b from-gray-900 to-gray-800 text-white ${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 ease-in-out flex-shrink-0 shadow-2xl relative`}>
        {/* Header */}
        <div className="p-4 flex items-center justify-between border-b border-gray-700">
          <div className={`flex items-center overflow-hidden transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
            <Shield className="h-8 w-8 mr-3 text-green-500 flex-shrink-0" />
            <span className="text-xl font-bold whitespace-nowrap">
              Admin Panel
            </span>
          </div>
          {!isSidebarOpen && <Shield className="h-8 w-8 mx-auto text-green-500" />}
        </div>
        {/* Toggle Button */}
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="absolute -right-3 top-20 bg-gray-700 hover:bg-gray-600 text-white rounded-full p-1.5 shadow-lg transition-all duration-200 hover:scale-110 z-10">
          {isSidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>
        {/* Navigation */}
        <nav className="mt-6 px-2">
          {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center py-3 px-3 mb-1 rounded-lg transition-all duration-200 group relative ${isActive ? 'bg-gray-700 shadow-md' : 'hover:bg-gray-700/50'}`}>
                <Icon className={`h-5 w-5 flex-shrink-0 transition-transform duration-200 ${isActive ? 'scale-110 text-green-500' : 'group-hover:scale-110'}`} />
                <span className={`ml-3 whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
                  {item.label}
                </span>
                {!isSidebarOpen && <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity duration-200">
                    {item.label}
                  </div>}
                {isActive && <div className="absolute right-2 w-1 h-6 bg-green-500 rounded-full"></div>}
              </button>;
        })}
          <div className="my-4 border-t border-gray-700"></div>
          <button onClick={() => navigate('/dashboard')} className="w-full flex items-center py-3 px-3 mb-1 rounded-lg transition-all duration-200 group relative hover:bg-gray-700/50">
            <Home className="h-5 w-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
            <span className={`ml-3 whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
              Back to Dashboard
            </span>
            {!isSidebarOpen && <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity duration-200">
                Back to Dashboard
              </div>}
          </button>
        </nav>
      </div>
      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden overflow-y-auto">
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="px-4 py-3 flex items-center justify-between">
            <h1 className="text-xl font-semibold">Admin Panel</h1>
            <div className="relative">
              <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center hover:bg-gray-100 rounded-lg p-2 transition-colors duration-200">
                <img src={user.avatar} alt="User" className="h-8 w-8 rounded-full ring-2 ring-green-500" />
                <div className="ml-2 text-left">
                  <div className="text-sm font-medium">{user.name}</div>
                  <div className="text-xs text-gray-500">Administrator</div>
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
        </header>
        <main className="p-6">
          {activeTab === 'users' && <UserManagement />}
          {activeTab === 'farms' && <FarmManagement />}
          {activeTab === 'sensors' && <SensorManagement />}
          {activeTab === 'settings' && <SystemSettings />}
        </main>
      </div>
    </div>;
};