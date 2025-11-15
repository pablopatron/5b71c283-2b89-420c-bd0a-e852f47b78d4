import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, MapPin, User, Calendar, Leaf, TrendingUp, AlertCircle, X } from 'lucide-react';
interface Farm {
  id: string;
  name: string;
  owner: string;
  location: string;
  size: string;
  crops: string[];
  status: 'active' | 'inactive' | 'maintenance';
  registeredDate: string;
  lastActivity: string;
  sensors: number;
  healthScore: number;
}
export const FarmManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedFarm, setSelectedFarm] = useState<Farm | null>(null);
  const [farms, setFarms] = useState<Farm[]>([{
    id: '1',
    name: "Kamau's Farm",
    owner: 'John Kamau',
    location: 'Nakuru County',
    size: '5 acres',
    crops: ['Maize', 'Beans'],
    status: 'active',
    registeredDate: '2024-01-15',
    lastActivity: '2 hours ago',
    sensors: 3,
    healthScore: 92
  }, {
    id: '2',
    name: 'Green Valley Farm',
    owner: 'Mary Wanjiru',
    location: 'Kiambu County',
    size: '8 acres',
    crops: ['Tomatoes', 'Cabbage', 'Kale'],
    status: 'active',
    registeredDate: '2024-02-10',
    lastActivity: '1 day ago',
    sensors: 5,
    healthScore: 87
  }, {
    id: '3',
    name: 'Sunrise Agricultural',
    owner: 'Peter Ochieng',
    location: 'Uasin Gishu County',
    size: '12 acres',
    crops: ['Wheat', 'Barley'],
    status: 'maintenance',
    registeredDate: '2023-11-20',
    lastActivity: '3 days ago',
    sensors: 8,
    healthScore: 65
  }, {
    id: '4',
    name: 'Highland Produce',
    owner: 'Sarah Njeri',
    location: 'Nyandarua County',
    size: '6 acres',
    crops: ['Potatoes', 'Carrots'],
    status: 'active',
    registeredDate: '2024-03-05',
    lastActivity: '5 hours ago',
    sensors: 4,
    healthScore: 95
  }]);
  const [newFarm, setNewFarm] = useState({
    name: '',
    owner: '',
    location: '',
    size: '',
    crops: ''
  });
  const filteredFarms = farms.filter(farm => farm.name.toLowerCase().includes(searchTerm.toLowerCase()) || farm.owner.toLowerCase().includes(searchTerm.toLowerCase()) || farm.location.toLowerCase().includes(searchTerm.toLowerCase()));
  const handleAddFarm = (e: React.FormEvent) => {
    e.preventDefault();
    const farm: Farm = {
      id: Date.now().toString(),
      name: newFarm.name,
      owner: newFarm.owner,
      location: newFarm.location,
      size: newFarm.size,
      crops: newFarm.crops.split(',').map(c => c.trim()),
      status: 'active',
      registeredDate: new Date().toISOString().split('T')[0],
      lastActivity: 'Just now',
      sensors: 0,
      healthScore: 100
    };
    setFarms([...farms, farm]);
    setShowAddModal(false);
    setNewFarm({
      name: '',
      owner: '',
      location: '',
      size: '',
      crops: ''
    });
  };
  const handleEditFarm = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFarm) {
      setFarms(farms.map(f => f.id === selectedFarm.id ? {
        ...selectedFarm,
        crops: newFarm.crops.split(',').map(c => c.trim())
      } : f));
      setShowEditModal(false);
      setSelectedFarm(null);
      setNewFarm({
        name: '',
        owner: '',
        location: '',
        size: '',
        crops: ''
      });
    }
  };
  const handleDeleteFarm = (id: string) => {
    if (window.confirm('Are you sure you want to delete this farm?')) {
      setFarms(farms.filter(f => f.id !== id));
    }
  };
  const openEditModal = (farm: Farm) => {
    setSelectedFarm(farm);
    setNewFarm({
      name: farm.name,
      owner: farm.owner,
      location: farm.location,
      size: farm.size,
      crops: farm.crops.join(', ')
    });
    setShowEditModal(true);
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };
  return <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">Farm Management</h2>
          <p className="text-gray-600 mt-1">
            Manage and monitor all registered farms
          </p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-500 flex items-center">
          <Plus className="h-5 w-5 mr-2" />
          Add Farm
        </button>
      </div>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Farms</p>
              <p className="text-2xl font-bold">{farms.length}</p>
            </div>
            <Leaf className="h-10 w-10 text-green-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Farms</p>
              <p className="text-2xl font-bold text-green-600">
                {farms.filter(f => f.status === 'active').length}
              </p>
            </div>
            <TrendingUp className="h-10 w-10 text-green-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Acreage</p>
              <p className="text-2xl font-bold">
                {farms.reduce((acc, f) => acc + parseInt(f.size), 0).toFixed(0)}{' '}
                acres
              </p>
            </div>
            <MapPin className="h-10 w-10 text-blue-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg Health Score</p>
              <p className="text-2xl font-bold">
                {(farms.reduce((acc, f) => acc + f.healthScore, 0) / farms.length).toFixed(0)}
                %
              </p>
            </div>
            <AlertCircle className="h-10 w-10 text-amber-500" />
          </div>
        </div>
      </div>
      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow mb-6 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input type="text" placeholder="Search farms by name, owner, or location..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
      </div>
      {/* Farms Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Farm Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Owner
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Crops
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Health Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredFarms.map(farm => <tr key={farm.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {farm.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {farm.size} • {farm.sensors} sensors
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <User className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">
                        {farm.owner}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">
                        {farm.location}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {farm.crops.map((crop, index) => <span key={index} className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                          {crop}
                        </span>)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(farm.status)}`}>
                      {farm.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className={`text-sm font-bold ${getHealthScoreColor(farm.healthScore)}`}>
                        {farm.healthScore}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex space-x-2">
                      <button onClick={() => openEditModal(farm)} className="text-blue-600 hover:text-blue-800">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDeleteFarm(farm.id)} className="text-red-600 hover:text-red-800">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
      {/* Add Farm Modal */}
      {showAddModal && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Add New Farm</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={handleAddFarm}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Farm Name
                  </label>
                  <input type="text" required value={newFarm.name} onChange={e => setNewFarm({
                ...newFarm,
                name: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Owner Name
                  </label>
                  <input type="text" required value={newFarm.owner} onChange={e => setNewFarm({
                ...newFarm,
                owner: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <input type="text" required value={newFarm.location} onChange={e => setNewFarm({
                ...newFarm,
                location: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Farm Size (acres)
                  </label>
                  <input type="text" required value={newFarm.size} onChange={e => setNewFarm({
                ...newFarm,
                size: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Crops (comma-separated)
                  </label>
                  <input type="text" required value={newFarm.crops} onChange={e => setNewFarm({
                ...newFarm,
                crops: e.target.value
              })} placeholder="e.g. Maize, Beans, Tomatoes" className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500">
                  Add Farm
                </button>
              </div>
            </form>
          </div>
        </div>}
      {/* Edit Farm Modal */}
      {showEditModal && selectedFarm && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Edit Farm</h3>
              <button onClick={() => setShowEditModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={handleEditFarm}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Farm Name
                  </label>
                  <input type="text" required value={newFarm.name} onChange={e => setNewFarm({
                ...newFarm,
                name: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Owner Name
                  </label>
                  <input type="text" required value={newFarm.owner} onChange={e => setNewFarm({
                ...newFarm,
                owner: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <input type="text" required value={newFarm.location} onChange={e => setNewFarm({
                ...newFarm,
                location: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Farm Size (acres)
                  </label>
                  <input type="text" required value={newFarm.size} onChange={e => setNewFarm({
                ...newFarm,
                size: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Crops (comma-separated)
                  </label>
                  <input type="text" required value={newFarm.crops} onChange={e => setNewFarm({
                ...newFarm,
                crops: e.target.value
              })} placeholder="e.g. Maize, Beans, Tomatoes" className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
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