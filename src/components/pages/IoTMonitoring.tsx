import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, CloudRain, Thermometer, AlertTriangle, Users, Home, Settings, BarChart, ChevronDown, Bell, LogOut, Shield, ChevronLeft, ChevronRight, Droplets, Sun, Wind, Activity, Battery, Wifi, WifiOff, Sparkles } from 'lucide-react';
import { User } from '../../App';
interface IoTMonitoringProps {
  user: User;
  onLogout: () => void;
}
interface Sensor {
  id: string;
  name: string;
  type: 'soil' | 'weather' | 'light';
  location: string;
  status: 'online' | 'offline';
  battery: number;
  lastUpdate: string;
  readings: {
    value: number;
    unit: string;
    status: 'optimal' | 'warning' | 'critical';
  };
}
export const IoTMonitoring: React.FC<IoTMonitoringProps> = ({
  user,
  onLogout
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [sensors, setSensors] = useState<Sensor[]>([{
    id: '1',
    name: 'Soil Moisture Sensor A',
    type: 'soil',
    location: 'North Field',
    status: 'online',
    battery: 85,
    lastUpdate: '2 mins ago',
    readings: {
      value: 42,
      unit: '%',
      status: 'optimal'
    }
  }, {
    id: '2',
    name: 'Soil Moisture Sensor B',
    type: 'soil',
    location: 'East Field',
    status: 'online',
    battery: 72,
    lastUpdate: '5 mins ago',
    readings: {
      value: 28,
      unit: '%',
      status: 'warning'
    }
  }, {
    id: '3',
    name: 'Temperature Sensor',
    type: 'weather',
    location: 'Central Station',
    status: 'online',
    battery: 91,
    lastUpdate: '1 min ago',
    readings: {
      value: 24,
      unit: '°C',
      status: 'optimal'
    }
  }, {
    id: '4',
    name: 'Light Intensity Sensor',
    type: 'light',
    location: 'West Field',
    status: 'offline',
    battery: 15,
    lastUpdate: '2 hours ago',
    readings: {
      value: 0,
      unit: 'lux',
      status: 'critical'
    }
  }]);
  const [selectedSensor, setSelectedSensor] = useState<Sensor | null>(sensors[0]);
  const [historicalData, setHistoricalData] = useState<number[]>([38, 40, 39, 42, 41, 43, 42, 44, 42, 43, 41, 42]);
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
  const handleLogout = () => {
    onLogout();
    navigate('/');
  };
  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(prevSensors => prevSensors.map(sensor => {
        if (sensor.status === 'online') {
          const variance = Math.random() * 4 - 2;
          const newValue = Math.max(0, Math.min(100, sensor.readings.value + variance));
          return {
            ...sensor,
            readings: {
              ...sensor.readings,
              value: Math.round(newValue)
            },
            lastUpdate: 'Just now'
          };
        }
        return sensor;
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);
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
  const getSensorIcon = (type: string) => {
    switch (type) {
      case 'soil':
        return <Droplets className="h-6 w-6" />;
      case 'weather':
        return <Thermometer className="h-6 w-6" />;
      case 'light':
        return <Sun className="h-6 w-6" />;
      default:
        return <Activity className="h-6 w-6" />;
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
            <h1 className="text-xl font-semibold">IoT Monitoring</h1>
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
          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Sensors</p>
                  <p className="text-2xl font-bold">{sensors.length}</p>
                </div>
                <Activity className="h-10 w-10 text-blue-500" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Online</p>
                  <p className="text-2xl font-bold text-green-600">
                    {sensors.filter(s => s.status === 'online').length}
                  </p>
                </div>
                <Wifi className="h-10 w-10 text-green-500" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Offline</p>
                  <p className="text-2xl font-bold text-red-600">
                    {sensors.filter(s => s.status === 'offline').length}
                  </p>
                </div>
                <WifiOff className="h-10 w-10 text-red-500" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Avg Battery</p>
                  <p className="text-2xl font-bold">
                    {Math.round(sensors.reduce((acc, s) => acc + s.battery, 0) / sensors.length)}
                    %
                  </p>
                </div>
                <Battery className="h-10 w-10 text-amber-500" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Sensor List */}
            <div className="lg:col-span-1 bg-white rounded-lg shadow">
              <div className="p-6 border-b">
                <h3 className="text-lg font-bold">Active Sensors</h3>
              </div>
              <div className="divide-y">
                {sensors.map(sensor => <button key={sensor.id} onClick={() => setSelectedSensor(sensor)} className={`w-full p-4 text-left hover:bg-gray-50 transition-colors duration-200 ${selectedSensor?.id === sensor.id ? 'bg-green-50' : ''}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg ${sensor.type === 'soil' ? 'bg-blue-100 text-blue-600' : sensor.type === 'weather' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'}`}>
                          {getSensorIcon(sensor.type)}
                        </div>
                        <div className="ml-3">
                          <p className="font-medium text-sm">{sensor.name}</p>
                          <p className="text-xs text-gray-500">
                            {sensor.location}
                          </p>
                        </div>
                      </div>
                      <div className={`h-3 w-3 rounded-full ${sensor.status === 'online' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">
                        {sensor.readings.value}
                        {sensor.readings.unit}
                      </span>
                      <span className="text-xs text-gray-500">
                        {sensor.lastUpdate}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center text-xs text-gray-500">
                        <Battery className="h-3 w-3 mr-1" />
                        {sensor.battery}%
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${sensor.readings.status === 'optimal' ? 'bg-green-100 text-green-800' : sensor.readings.status === 'warning' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'}`}>
                        {sensor.readings.status}
                      </span>
                    </div>
                  </button>)}
              </div>
            </div>
            {/* Sensor Details */}
            <div className="lg:col-span-2 space-y-6">
              {selectedSensor && <>
                  <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-bold mb-4">
                      {selectedSensor.name}
                    </h3>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">
                          Current Reading
                        </p>
                        <p className="text-3xl font-bold">
                          {selectedSensor.readings.value}
                          {selectedSensor.readings.unit}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Status</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${selectedSensor.status === 'online' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {selectedSensor.status}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">
                          Battery Level
                        </p>
                        <div className="flex items-center">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                            <div className={`h-2 rounded-full ${selectedSensor.battery > 50 ? 'bg-green-500' : selectedSensor.battery > 20 ? 'bg-amber-500' : 'bg-red-500'}`} style={{
                          width: `${selectedSensor.battery}%`
                        }}></div>
                          </div>
                          <span className="text-sm font-medium">
                            {selectedSensor.battery}%
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">
                          Last Update
                        </p>
                        <p className="text-sm font-medium">
                          {selectedSensor.lastUpdate}
                        </p>
                      </div>
                    </div>
                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-3">
                        Historical Data (Last 12 hours)
                      </h4>
                      <div className="h-48 flex items-end justify-around space-x-1">
                        {historicalData.map((value, i) => <div key={i} className="flex-1 bg-green-600 rounded-t hover:bg-green-500 transition-colors duration-200" style={{
                      height: `${value / 50 * 100}%`
                    }}></div>)}
                      </div>
                      <div className="flex justify-between mt-2 text-xs text-gray-500">
                        <span>12h ago</span>
                        <span>Now</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-bold mb-4">Recommendations</h3>
                    {selectedSensor.readings.status === 'optimal' ? <div className="bg-green-50 border-l-4 border-green-500 p-4">
                        <p className="text-green-800">
                          All parameters are within optimal range. Continue
                          current monitoring schedule.
                        </p>
                      </div> : selectedSensor.readings.status === 'warning' ? <div className="bg-amber-50 border-l-4 border-amber-500 p-4">
                        <p className="text-amber-800 font-medium mb-2">
                          Attention Required
                        </p>
                        <ul className="list-disc list-inside text-amber-700 space-y-1">
                          <li>Soil moisture is below optimal levels</li>
                          <li>Consider irrigation within the next 24 hours</li>
                          <li>Monitor closely for further changes</li>
                        </ul>
                      </div> : <div className="bg-red-50 border-l-4 border-red-500 p-4">
                        <p className="text-red-800 font-medium mb-2">
                          Critical Alert
                        </p>
                        <ul className="list-disc list-inside text-red-700 space-y-1">
                          <li>
                            Sensor is offline - check connection immediately
                          </li>
                          <li>Battery level critically low</li>
                          <li>
                            Replace or recharge battery as soon as possible
                          </li>
                        </ul>
                      </div>}
                  </div>
                </>}
            </div>
          </div>
        </main>
      </div>
    </div>;
};