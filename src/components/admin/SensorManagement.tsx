import React, { useState, createElement } from 'react';
import { Thermometer, Droplets, Sun, Activity, Battery, Wifi, WifiOff, MapPin, Edit, Trash2, Plus, X, CheckCircle, AlertCircle, Search, Filter, Download, Calendar, Settings } from 'lucide-react';
interface Sensor {
  id: string;
  name: string;
  type: 'soil' | 'weather' | 'light';
  location: string;
  farmId: string;
  farmName: string;
  status: 'online' | 'offline' | 'maintenance';
  battery: number;
  lastUpdate: string;
  installDate: string;
  readings: {
    value: number;
    unit: string;
    status: 'optimal' | 'warning' | 'critical';
  };
  coordinates: {
    lat: number;
    lng: number;
  };
}
export const SensorManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedSensor, setSelectedSensor] = useState<Sensor | null>(null);
  const [sensors, setSensors] = useState<Sensor[]>([{
    id: '1',
    name: 'Soil Moisture Sensor A',
    type: 'soil',
    location: 'North Field',
    farmId: 'F001',
    farmName: "John's Farm",
    status: 'online',
    battery: 85,
    lastUpdate: '2 mins ago',
    installDate: '2024-01-15',
    readings: {
      value: 42,
      unit: '%',
      status: 'optimal'
    },
    coordinates: {
      lat: -0.3031,
      lng: 36.08
    }
  }, {
    id: '2',
    name: 'Soil Moisture Sensor B',
    type: 'soil',
    location: 'East Field',
    farmId: 'F002',
    farmName: "Mary's Farm",
    status: 'online',
    battery: 72,
    lastUpdate: '5 mins ago',
    installDate: '2024-02-10',
    readings: {
      value: 28,
      unit: '%',
      status: 'warning'
    },
    coordinates: {
      lat: -1.2921,
      lng: 36.8219
    }
  }, {
    id: '3',
    name: 'Temperature Sensor',
    type: 'weather',
    location: 'Central Station',
    farmId: 'F001',
    farmName: "John's Farm",
    status: 'online',
    battery: 91,
    lastUpdate: '1 min ago',
    installDate: '2024-01-20',
    readings: {
      value: 24,
      unit: '°C',
      status: 'optimal'
    },
    coordinates: {
      lat: -0.3031,
      lng: 36.085
    }
  }, {
    id: '4',
    name: 'Light Intensity Sensor',
    type: 'light',
    location: 'West Field',
    farmId: 'F003',
    farmName: "Peter's Farm",
    status: 'offline',
    battery: 15,
    lastUpdate: '2 hours ago',
    installDate: '2023-11-20',
    readings: {
      value: 0,
      unit: 'lux',
      status: 'critical'
    },
    coordinates: {
      lat: 0.5143,
      lng: 35.2698
    }
  }, {
    id: '5',
    name: 'Soil Moisture Sensor C',
    type: 'soil',
    location: 'South Field',
    farmId: 'F004',
    farmName: "Sarah's Farm",
    status: 'maintenance',
    battery: 45,
    lastUpdate: '1 day ago',
    installDate: '2024-03-05',
    readings: {
      value: 35,
      unit: '%',
      status: 'optimal'
    },
    coordinates: {
      lat: -0.4172,
      lng: 36.9566
    }
  }]);
  const [newSensor, setNewSensor] = useState({
    name: '',
    type: 'soil' as 'soil' | 'weather' | 'light',
    location: '',
    farmId: '',
    farmName: ''
  });
  const filteredSensors = sensors.filter(sensor => {
    const matchesSearch = sensor.name.toLowerCase().includes(searchTerm.toLowerCase()) || sensor.location.toLowerCase().includes(searchTerm.toLowerCase()) || sensor.farmName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || sensor.type === filterType;
    const matchesStatus = filterStatus === 'all' || sensor.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });
  const handleAddSensor = (e: React.FormEvent) => {
    e.preventDefault();
    const sensor: Sensor = {
      id: Date.now().toString(),
      name: newSensor.name,
      type: newSensor.type,
      location: newSensor.location,
      farmId: newSensor.farmId,
      farmName: newSensor.farmName,
      status: 'online',
      battery: 100,
      lastUpdate: 'Just now',
      installDate: new Date().toISOString().split('T')[0],
      readings: {
        value: 0,
        unit: newSensor.type === 'soil' ? '%' : newSensor.type === 'weather' ? '°C' : 'lux',
        status: 'optimal'
      },
      coordinates: {
        lat: 0,
        lng: 0
      }
    };
    setSensors([...sensors, sensor]);
    setShowAddModal(false);
    setNewSensor({
      name: '',
      type: 'soil',
      location: '',
      farmId: '',
      farmName: ''
    });
  };
  const handleEditSensor = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSensor) {
      setSensors(sensors.map(s => s.id === selectedSensor.id ? {
        ...s,
        name: newSensor.name,
        type: newSensor.type,
        location: newSensor.location,
        farmId: newSensor.farmId,
        farmName: newSensor.farmName
      } : s));
      setShowEditModal(false);
      setSelectedSensor(null);
      setNewSensor({
        name: '',
        type: 'soil',
        location: '',
        farmId: '',
        farmName: ''
      });
    }
  };
  const handleDeleteSensor = (id: string) => {
    if (window.confirm('Are you sure you want to delete this sensor?')) {
      setSensors(sensors.filter(s => s.id !== id));
    }
  };
  const openEditModal = (sensor: Sensor) => {
    setSelectedSensor(sensor);
    setNewSensor({
      name: sensor.name,
      type: sensor.type,
      location: sensor.location,
      farmId: sensor.farmId,
      farmName: sensor.farmName
    });
    setShowEditModal(true);
  };
  const getSensorIcon = (type: string) => {
    switch (type) {
      case 'soil':
        return <Droplets className="h-6 w-6 text-blue-600" />;
      case 'weather':
        return <Thermometer className="h-6 w-6 text-red-600" />;
      case 'light':
        return <Sun className="h-6 w-6 text-yellow-600" />;
      default:
        return <Activity className="h-6 w-6 text-gray-600" />;
    }
  };
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-100 text-green-800';
      case 'offline':
        return 'bg-red-100 text-red-800';
      case 'maintenance':
        return 'bg-amber-100 text-amber-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  const getReadingStatusColor = (status: string) => {
    switch (status) {
      case 'optimal':
        return 'text-green-600';
      case 'warning':
        return 'text-amber-600';
      case 'critical':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };
  const exportSensors = () => {
    const csvContent = [['Name', 'Type', 'Location', 'Farm', 'Status', 'Battery', 'Last Update', 'Install Date'].join(','), ...filteredSensors.map(sensor => [sensor.name, sensor.type, sensor.location, sensor.farmName, sensor.status, `${sensor.battery}%`, sensor.lastUpdate, sensor.installDate].join(','))].join('\n');
    const blob = new Blob([csvContent], {
      type: 'text/csv'
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sensors.csv';
    a.click();
  };
  return <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">Sensor Management</h2>
          <p className="text-gray-600 mt-1">
            Monitor and manage all IoT sensors across farms
          </p>
        </div>
        <div className="flex space-x-3">
          <button onClick={exportSensors} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
            <Download className="h-5 w-5 mr-2" />
            Export
          </button>
          <button onClick={() => setShowAddModal(true)} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-500 flex items-center">
            <Plus className="h-5 w-5 mr-2" />
            Add Sensor
          </button>
        </div>
      </div>

      {/* Stats Cards */}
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
              <p className="text-sm text-gray-500">Low Battery</p>
              <p className="text-2xl font-bold text-amber-600">
                {sensors.filter(s => s.battery < 30).length}
              </p>
            </div>
            <Battery className="h-10 w-10 text-amber-500" />
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow mb-6 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input type="text" placeholder="Search by name, location, or farm..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <select value={filterType} onChange={e => setFilterType(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
              <option value="all">All Types</option>
              <option value="soil">Soil Sensors</option>
              <option value="weather">Weather Sensors</option>
              <option value="light">Light Sensors</option>
            </select>
          </div>
          <div>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
              <option value="all">All Status</option>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
        </div>
      </div>

      {/* Sensors Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sensor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Farm & Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Current Reading
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Battery
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Update
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSensors.map(sensor => <tr key={sensor.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        {getSensorIcon(sensor.type)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {sensor.name}
                        </div>
                        <div className="text-sm text-gray-500 capitalize">
                          {sensor.type} Sensor
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 font-medium">
                      {sensor.farmName}
                    </div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {sensor.location}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadgeColor(sensor.status)}`}>
                      {sensor.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className={`text-sm font-bold ${getReadingStatusColor(sensor.readings.status)}`}>
                        {sensor.readings.value}
                        {sensor.readings.unit}
                      </span>
                      {sensor.readings.status === 'optimal' && <CheckCircle className="h-4 w-4 text-green-600 ml-2" />}
                      {sensor.readings.status === 'warning' && <AlertCircle className="h-4 w-4 text-amber-600 ml-2" />}
                      {sensor.readings.status === 'critical' && <AlertCircle className="h-4 w-4 text-red-600 ml-2" />}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div className={`h-2 rounded-full ${sensor.battery > 50 ? 'bg-green-500' : sensor.battery > 20 ? 'bg-amber-500' : 'bg-red-500'}`} style={{
                      width: `${sensor.battery}%`
                    }}></div>
                      </div>
                      <span className="text-sm text-gray-700">
                        {sensor.battery}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {sensor.lastUpdate}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      Installed: {sensor.installDate}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex space-x-2">
                      <button onClick={() => openEditModal(sensor)} className="text-blue-600 hover:text-blue-800" title="Edit sensor">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-800" title="Configure sensor">
                        <Settings className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDeleteSensor(sensor.id)} className="text-red-600 hover:text-red-800" title="Delete sensor">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Sensor Modal */}
      {showAddModal && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Add New Sensor</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={handleAddSensor}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sensor Name
                  </label>
                  <input type="text" required value={newSensor.name} onChange={e => setNewSensor({
                ...newSensor,
                name: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sensor Type
                  </label>
                  <select value={newSensor.type} onChange={e => setNewSensor({
                ...newSensor,
                type: e.target.value as 'soil' | 'weather' | 'light'
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option value="soil">Soil Sensor</option>
                    <option value="weather">Weather Sensor</option>
                    <option value="light">Light Sensor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <input type="text" required value={newSensor.location} onChange={e => setNewSensor({
                ...newSensor,
                location: e.target.value
              })} placeholder="e.g. North Field" className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Farm ID
                  </label>
                  <input type="text" required value={newSensor.farmId} onChange={e => setNewSensor({
                ...newSensor,
                farmId: e.target.value
              })} placeholder="e.g. F001" className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Farm Name
                  </label>
                  <input type="text" required value={newSensor.farmName} onChange={e => setNewSensor({
                ...newSensor,
                farmName: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500">
                  Add Sensor
                </button>
              </div>
            </form>
          </div>
        </div>}

      {/* Edit Sensor Modal */}
      {showEditModal && selectedSensor && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Edit Sensor</h3>
              <button onClick={() => setShowEditModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={handleEditSensor}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sensor Name
                  </label>
                  <input type="text" required value={newSensor.name} onChange={e => setNewSensor({
                ...newSensor,
                name: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sensor Type
                  </label>
                  <select value={newSensor.type} onChange={e => setNewSensor({
                ...newSensor,
                type: e.target.value as 'soil' | 'weather' | 'light'
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option value="soil">Soil Sensor</option>
                    <option value="weather">Weather Sensor</option>
                    <option value="light">Light Sensor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <input type="text" required value={newSensor.location} onChange={e => setNewSensor({
                ...newSensor,
                location: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Farm ID
                  </label>
                  <input type="text" required value={newSensor.farmId} onChange={e => setNewSensor({
                ...newSensor,
                farmId: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Farm Name
                  </label>
                  <input type="text" required value={newSensor.farmName} onChange={e => setNewSensor({
                ...newSensor,
                farmName: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowEditModal(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>}
    </div>;
};