import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, CloudRain, Thermometer, AlertTriangle, Users, Home, Settings, BarChart, ChevronDown, Bell, LogOut, Shield, ChevronLeft, ChevronRight, X, Check, Clock, Filter, Search } from 'lucide-react';
import { User } from '../../App';
interface AlertsPageProps {
  user: User;
  onLogout: () => void;
}
interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  category: 'weather' | 'disease' | 'sensor' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionRequired: boolean;
}
export const AlertsPage: React.FC<AlertsPageProps> = ({
  user,
  onLogout
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [alerts, setAlerts] = useState<Alert[]>([{
    id: '1',
    type: 'critical',
    category: 'weather',
    title: 'Heavy Rain Warning',
    message: 'Heavy rainfall expected in the next 24 hours. Secure equipment and prepare drainage systems.',
    timestamp: '2024-03-15 08:30 AM',
    read: false,
    actionRequired: true
  }, {
    id: '2',
    type: 'warning',
    category: 'disease',
    title: 'Disease Detection Alert',
    message: 'Fall armyworm detected in North Field. Immediate treatment recommended.',
    timestamp: '2024-03-15 07:15 AM',
    read: false,
    actionRequired: true
  }, {
    id: '3',
    type: 'critical',
    category: 'sensor',
    title: 'Sensor Offline',
    message: 'Soil moisture sensor in West Field has been offline for 2 hours. Check connection and battery.',
    timestamp: '2024-03-15 06:00 AM',
    read: false,
    actionRequired: true
  }, {
    id: '4',
    type: 'warning',
    category: 'weather',
    title: 'High Temperature Alert',
    message: 'Temperatures expected to reach 35°C today. Increase irrigation frequency.',
    timestamp: '2024-03-14 09:00 PM',
    read: true,
    actionRequired: false
  }, {
    id: '5',
    type: 'info',
    category: 'system',
    title: 'System Update Available',
    message: 'A new version of AgriShield is available with improved disease detection.',
    timestamp: '2024-03-14 03:30 PM',
    read: true,
    actionRequired: false
  }, {
    id: '6',
    type: 'warning',
    category: 'sensor',
    title: 'Low Battery Warning',
    message: 'Temperature sensor battery at 15%. Replace battery soon.',
    timestamp: '2024-03-14 02:00 PM',
    read: true,
    actionRequired: false
  }]);
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
  const handleLogout = () => {
    onLogout();
    navigate('/');
  };
  const markAsRead = (alertId: string) => {
    setAlerts(alerts.map(alert => alert.id === alertId ? {
      ...alert,
      read: true
    } : alert));
  };
  const markAllAsRead = () => {
    setAlerts(alerts.map(alert => ({
      ...alert,
      read: true
    })));
  };
  const deleteAlert = (alertId: string) => {
    setAlerts(alerts.filter(alert => alert.id !== alertId));
  };
  const filteredAlerts = alerts.filter(alert => {
    const matchesFilter = selectedFilter === 'all' || selectedFilter === 'unread' && !alert.read || selectedFilter === 'action' && alert.actionRequired || alert.category === selectedFilter;
    const matchesSearch = alert.title.toLowerCase().includes(searchTerm.toLowerCase()) || alert.message.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });
  const unreadCount = alerts.filter(a => !a.read).length;
  const actionRequiredCount = alerts.filter(a => a.actionRequired && !a.read).length;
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
  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'border-red-500 bg-red-50';
      case 'warning':
        return 'border-amber-500 bg-amber-50';
      case 'info':
        return 'border-blue-500 bg-blue-50';
      default:
        return 'border-gray-500 bg-gray-50';
    }
  };
  const getAlertIcon = (category: string) => {
    switch (category) {
      case 'weather':
        return <CloudRain className="h-5 w-5" />;
      case 'disease':
        return <Leaf className="h-5 w-5" />;
      case 'sensor':
        return <Thermometer className="h-5 w-5" />;
      case 'system':
        return <Settings className="h-5 w-5" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };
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
          <button onClick={() => navigate('/settings')} className="w-full flex items-center py-3 px-3 mb-1 rounded-lg transition-all duration-200 group relative hover:bg-green-700/50">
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
            <h1 className="text-xl font-semibold">Alerts & Notifications</h1>
            <div className="flex items-center space-x-4">
              <button onClick={() => navigate('/alerts')} className="p-2 relative hover:bg-gray-100 rounded-full transition-colors duration-200">
                <Bell className="h-6 w-6 text-gray-600" />
                {unreadCount > 0 && <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>}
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
        <main className="p-6">
          {/* Alert Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Alerts</p>
                  <p className="text-2xl font-bold">{alerts.length}</p>
                </div>
                <Bell className="h-10 w-10 text-blue-500" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Unread</p>
                  <p className="text-2xl font-bold text-red-600">
                    {unreadCount}
                  </p>
                </div>
                <AlertTriangle className="h-10 w-10 text-red-500" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Action Required</p>
                  <p className="text-2xl font-bold text-amber-600">
                    {actionRequiredCount}
                  </p>
                </div>
                <Clock className="h-10 w-10 text-amber-500" />
              </div>
            </div>
          </div>
          {/* Filters and Search */}
          <div className="bg-white rounded-lg shadow mb-6">
            <div className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {['all', 'unread', 'action', 'weather', 'disease', 'sensor', 'system'].map(filter => <button key={filter} onClick={() => setSelectedFilter(filter)} className={`px-4 py-2 rounded-md capitalize transition-colors duration-200 ${selectedFilter === filter ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                      {filter}
                    </button>)}
                </div>
                <div className="flex gap-2">
                  <div className="relative flex-1 md:w-64">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input type="text" placeholder="Search alerts..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" />
                  </div>
                  {unreadCount > 0 && <button onClick={markAllAsRead} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-500 whitespace-nowrap">
                      Mark All Read
                    </button>}
                </div>
              </div>
            </div>
          </div>
          {/* Alerts List */}
          <div className="space-y-4">
            {filteredAlerts.length === 0 ? <div className="bg-white rounded-lg shadow p-12 text-center">
                <Bell className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  No alerts found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your filters or search terms
                </p>
              </div> : filteredAlerts.map(alert => <div key={alert.id} className={`bg-white rounded-lg shadow border-l-4 ${getAlertColor(alert.type)} ${!alert.read ? 'ring-2 ring-blue-200' : ''}`}>
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className={`p-3 rounded-lg ${alert.type === 'critical' ? 'bg-red-100 text-red-600' : alert.type === 'warning' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
                          {getAlertIcon(alert.category)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="text-lg font-semibold">
                              {alert.title}
                            </h3>
                            {!alert.read && <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                New
                              </span>}
                            {alert.actionRequired && <span className="px-2 py-1 bg-amber-100 text-amber-800 text-xs rounded-full">
                                Action Required
                              </span>}
                          </div>
                          <p className="text-gray-700 mb-3">{alert.message}</p>
                          <div className="flex items-center text-sm text-gray-500">
                            <Clock className="h-4 w-4 mr-1" />
                            {alert.timestamp}
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        {!alert.read && <button onClick={() => markAsRead(alert.id)} className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200" title="Mark as read">
                            <Check className="h-5 w-5" />
                          </button>}
                        <button onClick={() => deleteAlert(alert.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200" title="Delete alert">
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>)}
          </div>
        </main>
      </div>
    </div>;
};