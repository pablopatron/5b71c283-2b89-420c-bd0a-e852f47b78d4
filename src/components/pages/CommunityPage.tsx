import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, CloudRain, Thermometer, AlertTriangle, Users, Home, Settings, BarChart, ChevronDown, Bell, LogOut, Shield, ChevronLeft, ChevronRight, MessageCircle, ThumbsUp, Share2, BookOpen, Award, Search, Plus, Send, X } from 'lucide-react';
import { User } from '../../App';
interface CommunityPageProps {
  user: User;
  onLogout: () => void;
}
interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  title: string;
  content: string;
  category: string;
  likes: number;
  comments: number;
  timestamp: string;
  isLiked: boolean;
}
interface KnowledgeArticle {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readTime: string;
  image: string;
}
export const CommunityPage: React.FC<CommunityPageProps> = ({
  user,
  onLogout
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [activeTab, setActiveTab] = useState<'forum' | 'knowledge' | 'experts'>('forum');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [posts, setPosts] = useState<Post[]>([{
    id: '1',
    author: {
      name: 'John Kimani',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      role: 'Experienced Farmer'
    },
    title: 'Best practices for maize farming in dry season',
    content: 'I have been farming maize for 15 years in Nakuru. Here are some tips that have worked well for me during dry seasons...',
    category: 'Crop Management',
    likes: 24,
    comments: 8,
    timestamp: '2 hours ago',
    isLiked: false
  }, {
    id: '2',
    author: {
      name: 'Mary Wanjiku',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      role: 'Agricultural Expert'
    },
    title: 'Dealing with Fall Armyworm infestation',
    content: 'Fall armyworm has been a major challenge this season. I want to share some effective organic control methods...',
    category: 'Pest Control',
    likes: 42,
    comments: 15,
    timestamp: '5 hours ago',
    isLiked: true
  }, {
    id: '3',
    author: {
      name: 'Peter Ochieng',
      avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
      role: 'New Farmer'
    },
    title: 'Need advice on soil preparation',
    content: 'I am new to farming and need guidance on how to prepare my soil for planting. What are the essential steps?',
    category: 'Soil Management',
    likes: 18,
    comments: 12,
    timestamp: '1 day ago',
    isLiked: false
  }]);
  const knowledgeArticles: KnowledgeArticle[] = [{
    id: '1',
    title: 'Complete Guide to Drip Irrigation Systems',
    excerpt: 'Learn how to set up and maintain an efficient drip irrigation system for your farm.',
    category: 'Water Management',
    author: 'Agricultural Extension Officer',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400'
  }, {
    id: '2',
    title: 'Organic Pest Control Methods',
    excerpt: 'Discover natural and sustainable ways to protect your crops from pests.',
    category: 'Pest Control',
    author: 'Dr. Sarah Mwangi',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400'
  }, {
    id: '3',
    title: 'Maximizing Yields in Small Farms',
    excerpt: 'Practical strategies to increase productivity on limited land.',
    category: 'Crop Management',
    author: 'John Kamau',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400'
  }];
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
  const handleLogout = () => {
    onLogout();
    navigate('/');
  };
  const handleLike = (postId: string) => {
    setPosts(posts.map(post => post.id === postId ? {
      ...post,
      isLiked: !post.isLiked,
      likes: post.isLiked ? post.likes - 1 : post.likes + 1
    } : post));
  };
  const categories = ['all', 'Crop Management', 'Pest Control', 'Soil Management', 'Water Management', 'Market Information'];
  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || post.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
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
            <h1 className="text-xl font-semibold">Community</h1>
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
          {/* Tabs */}
          <div className="mb-6 flex space-x-2">
            <button onClick={() => setActiveTab('forum')} className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${activeTab === 'forum' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
              <MessageCircle className="h-5 w-5 inline mr-2" />
              Forum
            </button>
            <button onClick={() => setActiveTab('knowledge')} className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${activeTab === 'knowledge' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
              <BookOpen className="h-5 w-5 inline mr-2" />
              Knowledge Base
            </button>
            <button onClick={() => setActiveTab('experts')} className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${activeTab === 'experts' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
              <Award className="h-5 w-5 inline mr-2" />
              Expert Advice
            </button>
          </div>
          {/* Forum Tab */}
          {activeTab === 'forum' && <>
              {/* Search and Create Post */}
              <div className="mb-6 flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input type="text" placeholder="Search discussions..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <button onClick={() => setShowNewPostModal(true)} className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-500 flex items-center justify-center whitespace-nowrap">
                  <Plus className="h-5 w-5 mr-2" />
                  New Discussion
                </button>
              </div>
              {/* Category Filters */}
              <div className="mb-6 flex flex-wrap gap-2">
                {categories.map(category => <button key={category} onClick={() => setSelectedCategory(category)} className={`px-4 py-2 rounded-full capitalize transition-colors duration-200 ${selectedCategory === category ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                    {category}
                  </button>)}
              </div>
              {/* Posts */}
              <div className="space-y-4">
                {filteredPosts.map(post => <div key={post.id} className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-start space-x-4">
                      <img src={post.author.avatar} alt={post.author.name} className="h-12 w-12 rounded-full" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h3 className="font-semibold">
                              {post.author.name}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {post.author.role} · {post.timestamp}
                            </p>
                          </div>
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            {post.category}
                          </span>
                        </div>
                        <h2 className="text-lg font-bold mb-2">{post.title}</h2>
                        <p className="text-gray-700 mb-4">{post.content}</p>
                        <div className="flex items-center space-x-6 text-sm text-gray-500">
                          <button onClick={() => handleLike(post.id)} className={`flex items-center space-x-1 hover:text-green-600 transition-colors duration-200 ${post.isLiked ? 'text-green-600' : ''}`}>
                            <ThumbsUp className={`h-5 w-5 ${post.isLiked ? 'fill-current' : ''}`} />
                            <span>{post.likes}</span>
                          </button>
                          <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors duration-200">
                            <MessageCircle className="h-5 w-5" />
                            <span>{post.comments}</span>
                          </button>
                          <button className="flex items-center space-x-1 hover:text-purple-600 transition-colors duration-200">
                            <Share2 className="h-5 w-5" />
                            <span>Share</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>)}
              </div>
            </>}
          {/* Knowledge Base Tab */}
          {activeTab === 'knowledge' && <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {knowledgeArticles.map(article => <div key={article.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow duration-200 cursor-pointer">
                  <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      {article.category}
                    </span>
                    <h3 className="text-lg font-bold mt-3 mb-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{article.author}</span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>)}
            </div>}
          {/* Expert Advice Tab */}
          {activeTab === 'experts' && <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center mb-4">
                  <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Expert" className="h-16 w-16 rounded-full" />
                  <div className="ml-4">
                    <h3 className="font-bold">Dr. Sarah Mwangi</h3>
                    <p className="text-sm text-gray-500">
                      Agricultural Specialist
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">
                  15+ years experience in sustainable farming practices and crop
                  disease management.
                </p>
                <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-500">
                  Contact Expert
                </button>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center mb-4">
                  <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="Expert" className="h-16 w-16 rounded-full" />
                  <div className="ml-4">
                    <h3 className="font-bold">John Kamau</h3>
                    <p className="text-sm text-gray-500">Irrigation Expert</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">
                  Specialized in water management and drip irrigation systems
                  for small-scale farms.
                </p>
                <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-500">
                  Contact Expert
                </button>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center mb-4">
                  <img src="https://randomuser.me/api/portraits/women/85.jpg" alt="Expert" className="h-16 w-16 rounded-full" />
                  <div className="ml-4">
                    <h3 className="font-bold">Grace Njeri</h3>
                    <p className="text-sm text-gray-500">
                      Organic Farming Consultant
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">
                  Expert in organic pest control and natural fertilization
                  methods.
                </p>
                <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-500">
                  Contact Expert
                </button>
              </div>
            </div>}
        </main>
      </div>
      {/* New Post Modal */}
      {showNewPostModal && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Create New Discussion</h3>
                <button onClick={() => setShowNewPostModal(false)} className="text-gray-500 hover:text-gray-700">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title
                  </label>
                  <input type="text" placeholder="What's your question or topic?" className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option>Crop Management</option>
                    <option>Pest Control</option>
                    <option>Soil Management</option>
                    <option>Water Management</option>
                    <option>Market Information</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea rows={6} placeholder="Share more details about your question or experience..." className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"></textarea>
                </div>
                <div className="flex justify-end space-x-3">
                  <button type="button" onClick={() => setShowNewPostModal(false)} className="px-6 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">
                    Cancel
                  </button>
                  <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500 flex items-center">
                    <Send className="h-4 w-4 mr-2" />
                    Post
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>}
    </div>;
};