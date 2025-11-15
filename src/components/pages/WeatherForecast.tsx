import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, CloudRain, Thermometer, AlertTriangle, Users, Home, Settings, BarChart, ChevronDown, Bell, LogOut, Shield, ChevronLeft, ChevronRight, Sun, Cloud, Wind, Droplets, Eye, Sunrise, Sunset, Navigation, Sparkles } from 'lucide-react';
import { User } from '../../App';
interface WeatherForecastProps {
  user: User;
  onLogout: () => void;
}
interface DayForecast {
  day: string;
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  precipitation: number;
  humidity: number;
  windSpeed: number;
}
interface HourlyForecast {
  time: string;
  temp: number;
  condition: string;
  precipitation: number;
}
export const WeatherForecast: React.FC<WeatherForecastProps> = ({
  user,
  onLogout
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [selectedDay, setSelectedDay] = useState(0);
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
  const handleLogout = () => {
    onLogout();
    navigate('/');
  };
  const weeklyForecast: DayForecast[] = [{
    day: 'Today',
    date: 'Mar 15',
    high: 28,
    low: 18,
    condition: 'Partly Cloudy',
    icon: 'cloud',
    precipitation: 20,
    humidity: 65,
    windSpeed: 15
  }, {
    day: 'Tomorrow',
    date: 'Mar 16',
    high: 26,
    low: 17,
    condition: 'Rainy',
    icon: 'rain',
    precipitation: 80,
    humidity: 75,
    windSpeed: 20
  }, {
    day: 'Sunday',
    date: 'Mar 17',
    high: 25,
    low: 16,
    condition: 'Cloudy',
    icon: 'cloud',
    precipitation: 40,
    humidity: 70,
    windSpeed: 18
  }, {
    day: 'Monday',
    date: 'Mar 18',
    high: 29,
    low: 19,
    condition: 'Sunny',
    icon: 'sun',
    precipitation: 10,
    humidity: 55,
    windSpeed: 12
  }, {
    day: 'Tuesday',
    date: 'Mar 19',
    high: 30,
    low: 20,
    condition: 'Sunny',
    icon: 'sun',
    precipitation: 5,
    humidity: 50,
    windSpeed: 10
  }, {
    day: 'Wednesday',
    date: 'Mar 20',
    high: 27,
    low: 18,
    condition: 'Partly Cloudy',
    icon: 'cloud',
    precipitation: 25,
    humidity: 60,
    windSpeed: 14
  }, {
    day: 'Thursday',
    date: 'Mar 21',
    high: 26,
    low: 17,
    condition: 'Rainy',
    icon: 'rain',
    precipitation: 70,
    humidity: 80,
    windSpeed: 22
  }];
  const hourlyForecast: HourlyForecast[] = [{
    time: '6 AM',
    temp: 18,
    condition: 'Clear',
    precipitation: 0
  }, {
    time: '9 AM',
    temp: 22,
    condition: 'Partly Cloudy',
    precipitation: 10
  }, {
    time: '12 PM',
    temp: 26,
    condition: 'Partly Cloudy',
    precipitation: 15
  }, {
    time: '3 PM',
    temp: 28,
    condition: 'Cloudy',
    precipitation: 20
  }, {
    time: '6 PM',
    temp: 24,
    condition: 'Cloudy',
    precipitation: 25
  }, {
    time: '9 PM',
    temp: 20,
    condition: 'Clear',
    precipitation: 10
  }];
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
  const getWeatherIcon = (icon: string) => {
    switch (icon) {
      case 'sun':
        return <Sun className="h-8 w-8 text-yellow-500" />;
      case 'cloud':
        return <Cloud className="h-8 w-8 text-gray-500" />;
      case 'rain':
        return <CloudRain className="h-8 w-8 text-blue-500" />;
      default:
        return <Sun className="h-8 w-8 text-yellow-500" />;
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
            <h1 className="text-xl font-semibold">Weather Forecast</h1>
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
          {/* Current Weather */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg shadow-lg p-8 text-white mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg opacity-90">Nakuru County, Kenya</p>
                <h2 className="text-5xl font-bold my-2">24°C</h2>
                <p className="text-xl">{weeklyForecast[0].condition}</p>
                <div className="flex items-center space-x-6 mt-4">
                  <div className="flex items-center">
                    <Droplets className="h-5 w-5 mr-2" />
                    <span>Humidity: {weeklyForecast[0].humidity}%</span>
                  </div>
                  <div className="flex items-center">
                    <Wind className="h-5 w-5 mr-2" />
                    <span>Wind: {weeklyForecast[0].windSpeed} km/h</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <Cloud className="h-32 w-32 opacity-90" />
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/20">
              <div className="flex items-center">
                <Sunrise className="h-8 w-8 mr-3" />
                <div>
                  <p className="text-sm opacity-75">Sunrise</p>
                  <p className="font-semibold">6:15 AM</p>
                </div>
              </div>
              <div className="flex items-center">
                <Sunset className="h-8 w-8 mr-3" />
                <div>
                  <p className="text-sm opacity-75">Sunset</p>
                  <p className="font-semibold">6:45 PM</p>
                </div>
              </div>
              <div className="flex items-center">
                <Eye className="h-8 w-8 mr-3" />
                <div>
                  <p className="text-sm opacity-75">Visibility</p>
                  <p className="font-semibold">10 km</p>
                </div>
              </div>
              <div className="flex items-center">
                <Navigation className="h-8 w-8 mr-3" />
                <div>
                  <p className="text-sm opacity-75">Pressure</p>
                  <p className="font-semibold">1013 hPa</p>
                </div>
              </div>
            </div>
          </div>
          {/* Hourly Forecast */}
          <div className="bg-white rounded-lg shadow mb-6">
            <div className="p-6 border-b">
              <h3 className="text-lg font-bold">Hourly Forecast</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {hourlyForecast.map((hour, index) => <div key={index} className="text-center p-4 border rounded-lg hover:shadow-md transition-shadow duration-200">
                    <p className="text-sm text-gray-500 mb-2">{hour.time}</p>
                    <Cloud className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-xl font-bold mb-1">{hour.temp}°C</p>
                    <p className="text-xs text-gray-500">{hour.condition}</p>
                    <div className="flex items-center justify-center mt-2">
                      <Droplets className="h-3 w-3 text-blue-500 mr-1" />
                      <span className="text-xs text-blue-600">
                        {hour.precipitation}%
                      </span>
                    </div>
                  </div>)}
              </div>
            </div>
          </div>
          {/* 7-Day Forecast */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b">
              <h3 className="text-lg font-bold">7-Day Forecast</h3>
            </div>
            <div className="divide-y">
              {weeklyForecast.map((day, index) => <button key={index} onClick={() => setSelectedDay(index)} className={`w-full p-6 hover:bg-gray-50 transition-colors duration-200 ${selectedDay === index ? 'bg-blue-50' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6 flex-1">
                      <div className="w-24 text-left">
                        <p className="font-semibold">{day.day}</p>
                        <p className="text-sm text-gray-500">{day.date}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        {getWeatherIcon(day.icon)}
                        <span className="text-gray-700">{day.condition}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-8">
                      <div className="flex items-center">
                        <Droplets className="h-4 w-4 text-blue-500 mr-2" />
                        <span className="text-sm">{day.precipitation}%</span>
                      </div>
                      <div className="flex items-center">
                        <Wind className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="text-sm">{day.windSpeed} km/h</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-semibold">
                          {day.high}°
                        </span>
                        <span className="text-gray-400">/</span>
                        <span className="text-lg text-gray-500">
                          {day.low}°
                        </span>
                      </div>
                    </div>
                  </div>
                </button>)}
            </div>
          </div>
          {/* Farming Recommendations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold mb-4">
                Farming Recommendations
              </h3>
              <div className="space-y-4">
                <div className="bg-green-50 border-l-4 border-green-500 p-4">
                  <p className="font-semibold text-green-900 mb-1">
                    Good Day for Planting
                  </p>
                  <p className="text-sm text-green-800">
                    Weather conditions are favorable for planting maize and
                    beans today.
                  </p>
                </div>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
                  <p className="font-semibold text-blue-900 mb-1">
                    Irrigation Needed
                  </p>
                  <p className="text-sm text-blue-800">
                    No rain expected for the next 3 days. Consider irrigation
                    for your crops.
                  </p>
                </div>
                <div className="bg-amber-50 border-l-4 border-amber-500 p-4">
                  <p className="font-semibold text-amber-900 mb-1">
                    Storm Warning
                  </p>
                  <p className="text-sm text-amber-800">
                    Heavy rain expected on Sunday. Secure loose equipment and
                    prepare drainage.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold mb-4">Weather Alerts</h3>
              <div className="space-y-3">
                <div className="flex items-start p-3 bg-yellow-50 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">High Wind Advisory</p>
                    <p className="text-xs text-gray-600 mt-1">
                      Strong winds expected tomorrow. Secure irrigation
                      equipment.
                    </p>
                  </div>
                </div>
                <div className="flex items-start p-3 bg-blue-50 rounded-lg">
                  <CloudRain className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Heavy Rain Expected</p>
                    <p className="text-xs text-gray-600 mt-1">
                      80% chance of rain on Sunday. Plan indoor activities.
                    </p>
                  </div>
                </div>
                <div className="flex items-start p-3 bg-red-50 rounded-lg">
                  <Sun className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Heat Advisory</p>
                    <p className="text-xs text-gray-600 mt-1">
                      High temperatures next week. Increase irrigation
                      frequency.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>;
};