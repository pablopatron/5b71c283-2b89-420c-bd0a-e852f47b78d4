import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, CloudRain, Thermometer, AlertTriangle, Users, Home, Settings, BarChart, ChevronDown, Bell, LogOut, Shield, ChevronLeft, ChevronRight, Upload, Camera, X, CheckCircle, AlertCircle, Clock, Sparkles } from 'lucide-react';
import { User } from '../../App';
interface DiseaseDetectionProps {
  user: User;
  onLogout: () => void;
}
interface ScanResult {
  id: string;
  image: string;
  disease: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high';
  recommendations: string[];
  timestamp: string;
}
export const DiseaseDetection: React.FC<DiseaseDetectionProps> = ({
  user,
  onLogout
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [scanHistory, setScanHistory] = useState<ScanResult[]>([{
    id: '1',
    image: 'https://images.unsplash.com/photo-1622478913342-1edba49d55c3?w=400',
    disease: 'Fall Armyworm',
    confidence: 94,
    severity: 'high',
    recommendations: ['Apply recommended pesticide immediately', 'Remove affected plants to prevent spread', 'Monitor surrounding crops daily'],
    timestamp: '2024-03-14 10:30 AM'
  }, {
    id: '2',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400',
    disease: 'Healthy',
    confidence: 98,
    severity: 'low',
    recommendations: ['Continue current care routine', 'Monitor regularly'],
    timestamp: '2024-03-13 02:15 PM'
  }]);
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
  const handleLogout = () => {
    onLogout();
    navigate('/');
  };
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        setSelectedImage(e.target?.result as string);
        handleScan(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleScan = (image: string) => {
    setIsScanning(true);
    setScanResult(null);
    // Simulate AI processing
    setTimeout(() => {
      const diseases = [{
        name: 'Fall Armyworm',
        confidence: 94,
        severity: 'high' as const
      }, {
        name: 'Leaf Blight',
        confidence: 87,
        severity: 'medium' as const
      }, {
        name: 'Healthy',
        confidence: 98,
        severity: 'low' as const
      }];
      const result = diseases[Math.floor(Math.random() * diseases.length)];
      const newScan: ScanResult = {
        id: Date.now().toString(),
        image,
        disease: result.name,
        confidence: result.confidence,
        severity: result.severity,
        recommendations: result.name === 'Healthy' ? ['Continue current care routine', 'Monitor regularly'] : ['Apply recommended treatment immediately', 'Isolate affected plants', 'Monitor surrounding crops daily', 'Consider consulting an agricultural expert'],
        timestamp: new Date().toLocaleString()
      };
      setScanResult(newScan);
      setScanHistory([newScan, ...scanHistory]);
      setIsScanning(false);
    }, 2000);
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
            <h1 className="text-xl font-semibold">AI Disease Detection</h1>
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upload Section */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-bold mb-4">Scan Your Crops</h2>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-500 transition-colors duration-200">
                {!selectedImage ? <div>
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">
                      Upload or take a photo of your crop
                    </p>
                    <div className="flex justify-center space-x-4">
                      <label className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-500 cursor-pointer flex items-center">
                        <Camera className="h-5 w-5 mr-2" />
                        Take Photo
                        <input type="file" accept="image/*" capture="environment" onChange={handleImageUpload} className="hidden" />
                      </label>
                      <label className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 cursor-pointer flex items-center">
                        <Upload className="h-5 w-5 mr-2" />
                        Upload Image
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                      </label>
                    </div>
                  </div> : <div>
                    <div className="relative">
                      <img src={selectedImage} alt="Selected crop" className="max-h-96 mx-auto rounded-lg" />
                      <button onClick={() => {
                    setSelectedImage(null);
                    setScanResult(null);
                  }} className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600">
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    {isScanning && <div className="mt-4 flex items-center justify-center">
                        <Clock className="h-5 w-5 text-green-600 animate-spin mr-2" />
                        <span className="text-gray-600">
                          Analyzing image...
                        </span>
                      </div>}
                  </div>}
              </div>
              <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4">
                <h3 className="font-semibold text-blue-900 mb-2">
                  Tips for Best Results
                </h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Take photos in good lighting</li>
                  <li>• Focus on affected leaves or areas</li>
                  <li>• Capture multiple angles if possible</li>
                  <li>• Ensure the image is clear and in focus</li>
                </ul>
              </div>
            </div>
            {/* Results Section */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-bold mb-4">Scan Results</h2>
              {scanResult ? <div>
                  <div className={`p-4 rounded-lg mb-4 ${scanResult.severity === 'high' ? 'bg-red-50 border-l-4 border-red-500' : scanResult.severity === 'medium' ? 'bg-amber-50 border-l-4 border-amber-500' : 'bg-green-50 border-l-4 border-green-500'}`}>
                    <div className="flex items-center mb-2">
                      {scanResult.disease === 'Healthy' ? <CheckCircle className="h-6 w-6 text-green-600 mr-2" /> : <AlertCircle className="h-6 w-6 text-red-600 mr-2" />}
                      <h3 className="text-xl font-bold">
                        {scanResult.disease}
                      </h3>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div>
                        <span className="text-gray-600">Confidence:</span>
                        <span className="font-bold ml-1">
                          {scanResult.confidence}%
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Severity:</span>
                        <span className={`font-bold ml-1 capitalize ${scanResult.severity === 'high' ? 'text-red-600' : scanResult.severity === 'medium' ? 'text-amber-600' : 'text-green-600'}`}>
                          {scanResult.severity}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Recommendations:</h4>
                    <ul className="space-y-2">
                      {scanResult.recommendations.map((rec, index) => <li key={index} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{rec}</span>
                        </li>)}
                    </ul>
                  </div>
                  <button onClick={() => {
                setSelectedImage(null);
                setScanResult(null);
              }} className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-500">
                    Scan Another Image
                  </button>
                </div> : <div className="text-center text-gray-500 py-12">
                  <Leaf className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p>Upload an image to see detection results</p>
                </div>}
            </div>
          </div>
          {/* Scan History */}
          <div className="mt-6 bg-white rounded-lg shadow">
            <div className="p-6 border-b">
              <h3 className="text-lg font-bold">Recent Scans</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {scanHistory.map(scan => <div key={scan.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200">
                    <img src={scan.image} alt="Scan" className="w-full h-48 object-cover" />
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold">{scan.disease}</h4>
                        <span className={`px-2 py-1 text-xs rounded-full ${scan.severity === 'high' ? 'bg-red-100 text-red-800' : scan.severity === 'medium' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                          {scan.confidence}%
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">{scan.timestamp}</p>
                    </div>
                  </div>)}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>;
};