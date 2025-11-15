import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, CloudRain, Thermometer, AlertTriangle, Users, Home, Settings, BarChart, ChevronDown, Bell, LogOut, Shield, ChevronLeft, ChevronRight, Download, Calendar, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { User } from '../../App';
interface ReportsPageProps {
  user: User;
  onLogout: () => void;
}
export const ReportsPage: React.FC<ReportsPageProps> = ({
  user,
  onLogout
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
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
            <h1 className="text-xl font-semibold">Reports & Analytics</h1>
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
        <main className="p-6">
          {/* Period Selector */}
          <div className="mb-6 flex justify-between items-center">
            <div className="flex space-x-2">
              {['week', 'month', 'quarter', 'year'].map(period => <button key={period} onClick={() => setSelectedPeriod(period)} className={`px-4 py-2 rounded-md capitalize transition-colors duration-200 ${selectedPeriod === period ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                  {period}
                </button>)}
            </div>
            <button className="bg-white px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50 flex items-center transition-colors duration-200">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </button>
          </div>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-green-100 rounded-full p-3">
                  <Activity className="h-6 w-6 text-green-600" />
                </div>
                <span className="flex items-center text-green-600 text-sm font-medium">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +12%
                </span>
              </div>
              <h3 className="text-gray-500 text-sm font-medium">Crop Yield</h3>
              <p className="text-2xl font-bold mt-1">2,450 kg</p>
              <p className="text-xs text-gray-500 mt-1">
                vs. last {selectedPeriod}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-100 rounded-full p-3">
                  <Thermometer className="h-6 w-6 text-blue-600" />
                </div>
                <span className="flex items-center text-blue-600 text-sm font-medium">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +5%
                </span>
              </div>
              <h3 className="text-gray-500 text-sm font-medium">
                Avg Soil Moisture
              </h3>
              <p className="text-2xl font-bold mt-1">42%</p>
              <p className="text-xs text-gray-500 mt-1">Optimal range</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-amber-100 rounded-full p-3">
                  <AlertTriangle className="h-6 w-6 text-amber-600" />
                </div>
                <span className="flex items-center text-red-600 text-sm font-medium">
                  <TrendingDown className="h-4 w-4 mr-1" />
                  -8%
                </span>
              </div>
              <h3 className="text-gray-500 text-sm font-medium">
                Disease Incidents
              </h3>
              <p className="text-2xl font-bold mt-1">12</p>
              <p className="text-xs text-gray-500 mt-1">
                Reduced from last {selectedPeriod}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-purple-100 rounded-full p-3">
                  <BarChart className="h-6 w-6 text-purple-600" />
                </div>
                <span className="flex items-center text-green-600 text-sm font-medium">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +18%
                </span>
              </div>
              <h3 className="text-gray-500 text-sm font-medium">
                Farm Efficiency
              </h3>
              <p className="text-2xl font-bold mt-1">87%</p>
              <p className="text-xs text-gray-500 mt-1">Above target</p>
            </div>
          </div>
          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold mb-4">Crop Yield Trends</h3>
              <div className="h-64 flex items-end justify-around space-x-2">
                {[65, 75, 68, 82, 78, 85, 90, 88, 92, 95, 89, 94].map((height, i) => <div key={i} className="flex-1 bg-green-600 rounded-t hover:bg-green-500 transition-colors duration-200" style={{
                height: `${height}%`
              }}></div>)}
              </div>
              <div className="flex justify-between mt-4 text-xs text-gray-500">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
                <span>Jul</span>
                <span>Aug</span>
                <span>Sep</span>
                <span>Oct</span>
                <span>Nov</span>
                <span>Dec</span>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold mb-4">Resource Usage</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Water Usage</span>
                    <span className="text-sm text-gray-500">2,400 L</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{
                    width: '75%'
                  }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Fertilizer</span>
                    <span className="text-sm text-gray-500">85 kg</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{
                    width: '60%'
                  }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Pesticides</span>
                    <span className="text-sm text-gray-500">12 L</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-amber-600 h-2 rounded-full" style={{
                    width: '40%'
                  }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Labor Hours</span>
                    <span className="text-sm text-gray-500">240 hrs</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{
                    width: '85%'
                  }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Detailed Reports */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b">
              <h3 className="text-lg font-bold">Detailed Activity Log</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Activity
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Field
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      2024-03-15
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      Irrigation
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      North Field
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                        Completed
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      2 hours, 400L water used
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      2024-03-14
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      Pest Control
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      East Field
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                        Completed
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      Fall armyworm treatment applied
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      2024-03-13
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      Fertilization
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      West Field
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                        Completed
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      NPK 23-23-0, 50kg applied
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>;
};