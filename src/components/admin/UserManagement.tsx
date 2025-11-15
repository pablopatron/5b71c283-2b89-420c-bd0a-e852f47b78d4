import React, { useState, createElement } from 'react';
import { Search, Plus, Edit, Trash2, UserCheck, UserX, Mail, Phone, MapPin, Calendar, Shield, User as UserIcon, X, Filter, Download } from 'lucide-react';
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'farmer' | 'guest';
  status: 'active' | 'inactive' | 'suspended';
  location: string;
  farmSize?: string;
  registeredDate: string;
  lastActive: string;
  avatar: string;
}
export const UserManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([{
    id: '1',
    name: 'John Kamau',
    email: 'john.kamau@example.com',
    phone: '+254 712 345 678',
    role: 'farmer',
    status: 'active',
    location: 'Nakuru County',
    farmSize: '5 acres',
    registeredDate: '2024-01-15',
    lastActive: '2 hours ago',
    avatar: 'https://i.pravatar.cc/150?img=12'
  }, {
    id: '2',
    name: 'Mary Wanjiru',
    email: 'mary.wanjiru@example.com',
    phone: '+254 723 456 789',
    role: 'farmer',
    status: 'active',
    location: 'Kiambu County',
    farmSize: '8 acres',
    registeredDate: '2024-02-10',
    lastActive: '1 day ago',
    avatar: 'https://i.pravatar.cc/150?img=5'
  }, {
    id: '3',
    name: 'Admin User',
    email: 'admin@agrishield.com',
    phone: '+254 700 000 000',
    role: 'admin',
    status: 'active',
    location: 'Nairobi',
    registeredDate: '2023-12-01',
    lastActive: 'Just now',
    avatar: 'https://i.pravatar.cc/150?img=33'
  }, {
    id: '4',
    name: 'Peter Ochieng',
    email: 'peter.ochieng@example.com',
    phone: '+254 734 567 890',
    role: 'farmer',
    status: 'inactive',
    location: 'Uasin Gishu County',
    farmSize: '12 acres',
    registeredDate: '2023-11-20',
    lastActive: '2 weeks ago',
    avatar: 'https://i.pravatar.cc/150?img=8'
  }, {
    id: '5',
    name: 'Sarah Njeri',
    email: 'sarah.njeri@example.com',
    phone: '+254 745 678 901',
    role: 'farmer',
    status: 'active',
    location: 'Nyandarua County',
    farmSize: '6 acres',
    registeredDate: '2024-03-05',
    lastActive: '5 hours ago',
    avatar: 'https://i.pravatar.cc/150?img=9'
  }, {
    id: '6',
    name: 'Guest User',
    email: 'guest@example.com',
    phone: '+254 756 789 012',
    role: 'guest',
    status: 'active',
    location: 'Nairobi',
    registeredDate: '2024-03-14',
    lastActive: '30 mins ago',
    avatar: 'https://i.pravatar.cc/150?img=1'
  }]);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'farmer' as 'admin' | 'farmer' | 'guest',
    location: '',
    farmSize: ''
  });
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase()) || user.phone.includes(searchTerm);
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });
  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const user: User = {
      id: Date.now().toString(),
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      role: newUser.role,
      status: 'active',
      location: newUser.location,
      farmSize: newUser.farmSize || undefined,
      registeredDate: new Date().toISOString().split('T')[0],
      lastActive: 'Just now',
      avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
    };
    setUsers([...users, user]);
    setShowAddModal(false);
    setNewUser({
      name: '',
      email: '',
      phone: '',
      role: 'farmer',
      location: '',
      farmSize: ''
    });
  };
  const handleEditUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUser) {
      setUsers(users.map(u => u.id === selectedUser.id ? {
        ...u,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        location: newUser.location,
        farmSize: newUser.farmSize || undefined
      } : u));
      setShowEditModal(false);
      setSelectedUser(null);
      setNewUser({
        name: '',
        email: '',
        phone: '',
        role: 'farmer',
        location: '',
        farmSize: ''
      });
    }
  };
  const handleDeleteUser = (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };
  const handleToggleStatus = (id: string) => {
    setUsers(users.map(u => u.id === id ? {
      ...u,
      status: u.status === 'active' ? 'inactive' as const : 'active' as const
    } : u));
  };
  const openEditModal = (user: User) => {
    setSelectedUser(user);
    setNewUser({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      location: user.location,
      farmSize: user.farmSize || ''
    });
    setShowEditModal(true);
  };
  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-purple-100 text-purple-800';
      case 'farmer':
        return 'bg-green-100 text-green-800';
      case 'guest':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'suspended':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  const exportUsers = () => {
    const csvContent = [['Name', 'Email', 'Phone', 'Role', 'Status', 'Location', 'Farm Size', 'Registered Date'].join(','), ...filteredUsers.map(user => [user.name, user.email, user.phone, user.role, user.status, user.location, user.farmSize || 'N/A', user.registeredDate].join(','))].join('\n');
    const blob = new Blob([csvContent], {
      type: 'text/csv'
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'users.csv';
    a.click();
  };
  return <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">User Management</h2>
          <p className="text-gray-600 mt-1">
            Manage user accounts and permissions
          </p>
        </div>
        <div className="flex space-x-3">
          <button onClick={exportUsers} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
            <Download className="h-5 w-5 mr-2" />
            Export
          </button>
          <button onClick={() => setShowAddModal(true)} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-500 flex items-center">
            <Plus className="h-5 w-5 mr-2" />
            Add User
          </button>
        </div>
      </div>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Users</p>
              <p className="text-2xl font-bold">{users.length}</p>
            </div>
            <UserIcon className="h-10 w-10 text-blue-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Users</p>
              <p className="text-2xl font-bold text-green-600">
                {users.filter(u => u.status === 'active').length}
              </p>
            </div>
            <UserCheck className="h-10 w-10 text-green-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Farmers</p>
              <p className="text-2xl font-bold">
                {users.filter(u => u.role === 'farmer').length}
              </p>
            </div>
            <UserIcon className="h-10 w-10 text-green-500" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Admins</p>
              <p className="text-2xl font-bold">
                {users.filter(u => u.role === 'admin').length}
              </p>
            </div>
            <Shield className="h-10 w-10 text-purple-500" />
          </div>
        </div>
      </div>
      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow mb-6 p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input type="text" placeholder="Search by name, email, or phone..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <select value={filterRole} onChange={e => setFilterRole(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
              <option value="all">All Roles</option>
              <option value="admin">Admin</option>
              <option value="farmer">Farmer</option>
              <option value="guest">Guest</option>
            </select>
          </div>
          <div>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>
      </div>
      {/* Users Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Registered
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map(user => <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-full" />
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {user.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          Last active: {user.lastActive}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 flex items-center mb-1">
                      <Mail className="h-4 w-4 text-gray-400 mr-2" />
                      {user.email}
                    </div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <Phone className="h-4 w-4 text-gray-400 mr-2" />
                      {user.phone}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleBadgeColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadgeColor(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                      {user.location}
                    </div>
                    {user.farmSize && <div className="text-xs text-gray-500 ml-6">
                        {user.farmSize}
                      </div>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                      {user.registeredDate}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex space-x-2">
                      <button onClick={() => openEditModal(user)} className="text-blue-600 hover:text-blue-800" title="Edit user">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleToggleStatus(user.id)} className={`${user.status === 'active' ? 'text-gray-600 hover:text-gray-800' : 'text-green-600 hover:text-green-800'}`} title={user.status === 'active' ? 'Deactivate user' : 'Activate user'}>
                        {user.status === 'active' ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
                      </button>
                      <button onClick={() => handleDeleteUser(user.id)} className="text-red-600 hover:text-red-800" title="Delete user">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
      {/* Add User Modal */}
      {showAddModal && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Add New User</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={handleAddUser}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input type="text" required value={newUser.name} onChange={e => setNewUser({
                ...newUser,
                name: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input type="email" required value={newUser.email} onChange={e => setNewUser({
                ...newUser,
                email: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input type="tel" required value={newUser.phone} onChange={e => setNewUser({
                ...newUser,
                phone: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role
                  </label>
                  <select value={newUser.role} onChange={e => setNewUser({
                ...newUser,
                role: e.target.value as 'admin' | 'farmer' | 'guest'
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option value="farmer">Farmer</option>
                    <option value="admin">Admin</option>
                    <option value="guest">Guest</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <input type="text" required value={newUser.location} onChange={e => setNewUser({
                ...newUser,
                location: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                {newUser.role === 'farmer' && <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Farm Size (optional)
                    </label>
                    <input type="text" value={newUser.farmSize} onChange={e => setNewUser({
                ...newUser,
                farmSize: e.target.value
              })} placeholder="e.g. 5 acres" className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                  </div>}
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500">
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>}
      {/* Edit User Modal */}
      {showEditModal && selectedUser && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Edit User</h3>
              <button onClick={() => setShowEditModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={handleEditUser}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input type="text" required value={newUser.name} onChange={e => setNewUser({
                ...newUser,
                name: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input type="email" required value={newUser.email} onChange={e => setNewUser({
                ...newUser,
                email: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input type="tel" required value={newUser.phone} onChange={e => setNewUser({
                ...newUser,
                phone: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role
                  </label>
                  <select value={newUser.role} onChange={e => setNewUser({
                ...newUser,
                role: e.target.value as 'admin' | 'farmer' | 'guest'
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option value="farmer">Farmer</option>
                    <option value="admin">Admin</option>
                    <option value="guest">Guest</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <input type="text" required value={newUser.location} onChange={e => setNewUser({
                ...newUser,
                location: e.target.value
              })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                {newUser.role === 'farmer' && <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Farm Size (optional)
                    </label>
                    <input type="text" value={newUser.farmSize} onChange={e => setNewUser({
                ...newUser,
                farmSize: e.target.value
              })} placeholder="e.g. 5 acres" className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                  </div>}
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