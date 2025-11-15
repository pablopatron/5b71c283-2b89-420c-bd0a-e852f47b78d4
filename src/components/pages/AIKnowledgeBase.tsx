import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, CloudRain, Thermometer, AlertTriangle, Users, Home, Settings, BarChart, ChevronDown, Bell, LogOut, Shield, ChevronLeft, ChevronRight, Send, Bot, User as UserIcon, BookOpen, Search, Clock, Trash2, Download, Copy, ThumbsUp, ThumbsDown, Sparkles } from 'lucide-react';
import { User } from '../../App';
interface AIKnowledgeBaseProps {
  user: User;
  onLogout: () => void;
}
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isTyping?: boolean;
}
interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  timestamp: string;
}
interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  content: string;
  tags: string[];
  views: number;
  helpful: number;
}
export const AIKnowledgeBase: React.FC<AIKnowledgeBaseProps> = ({
  user,
  onLogout
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'articles' | 'history'>('chat');
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [currentConversation, setCurrentConversation] = useState<Conversation>({
    id: '1',
    title: 'New Conversation',
    messages: [{
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your AgriShield AI assistant. I can help you with farming advice, crop management, pest control, weather insights, and more. What would you like to know?",
      timestamp: new Date().toLocaleTimeString()
    }],
    timestamp: new Date().toISOString()
  });
  const [conversationHistory, setConversationHistory] = useState<Conversation[]>([{
    id: '2',
    title: 'Maize Farming Tips',
    messages: [],
    timestamp: '2024-03-14T10:30:00'
  }, {
    id: '3',
    title: 'Pest Control Methods',
    messages: [],
    timestamp: '2024-03-13T15:20:00'
  }]);
  const [knowledgeArticles] = useState<KnowledgeArticle[]>([{
    id: '1',
    title: 'Complete Guide to Maize Farming in Kenya',
    category: 'Crop Management',
    content: 'Maize is one of the most important crops in Kenya. Here are the best practices for successful maize farming...',
    tags: ['maize', 'planting', 'harvest'],
    views: 1250,
    helpful: 234
  }, {
    id: '2',
    title: 'Organic Pest Control Methods',
    category: 'Pest Control',
    content: 'Learn about natural and organic methods to control pests without harmful chemicals...',
    tags: ['organic', 'pest', 'natural'],
    views: 890,
    helpful: 167
  }, {
    id: '3',
    title: 'Water Conservation Techniques for Dry Seasons',
    category: 'Water Management',
    content: 'Effective strategies to conserve water during dry seasons and maximize irrigation efficiency...',
    tags: ['water', 'irrigation', 'conservation'],
    views: 1450,
    helpful: 298
  }, {
    id: '4',
    title: 'Soil Health and Fertilization',
    category: 'Soil Management',
    content: 'Understanding soil health and proper fertilization techniques for optimal crop growth...',
    tags: ['soil', 'fertilizer', 'nutrients'],
    views: 1120,
    helpful: 201
  }, {
    id: '5',
    title: 'Fall Armyworm: Detection and Control',
    category: 'Pest Control',
    content: 'Comprehensive guide to identifying and controlling fall armyworm infestations...',
    tags: ['fall armyworm', 'pest', 'control'],
    views: 2100,
    helpful: 412
  }, {
    id: '6',
    title: 'Climate-Smart Agriculture Practices',
    category: 'Sustainability',
    content: 'Adopt climate-smart practices to improve resilience and reduce environmental impact...',
    tags: ['climate', 'sustainability', 'practices'],
    views: 780,
    helpful: 145
  }]);
  const navigate = useNavigate();
  const currentPath = window.location.pathname;
  const handleLogout = () => {
    onLogout();
    navigate('/');
  };
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  useEffect(() => {
    scrollToBottom();
  }, [currentConversation.messages]);
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString()
    };
    setCurrentConversation({
      ...currentConversation,
      messages: [...currentConversation.messages, userMessage]
    });
    setInputMessage('');
    setIsTyping(true);
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toLocaleTimeString()
      };
      setCurrentConversation(prev => ({
        ...prev,
        messages: [...prev.messages, assistantMessage]
      }));
      setIsTyping(false);
    }, 1500);
  };
  const generateAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();
    if (lowerQuestion.includes('maize') || lowerQuestion.includes('corn')) {
      return 'For maize farming, I recommend:\n\n1. **Soil Preparation**: Ensure your soil has good drainage and is rich in organic matter. pH should be between 5.5-7.0.\n\n2. **Planting**: Plant during the rainy season (March-April or October-November). Space seeds 25-30cm apart in rows 75cm apart.\n\n3. **Fertilization**: Apply DAP at planting and top-dress with CAN 4-6 weeks after germination.\n\n4. **Pest Control**: Watch for fall armyworm and stem borers. Use integrated pest management approaches.\n\n5. **Harvesting**: Harvest when moisture content is around 13-15% for storage.\n\nWould you like more specific information on any of these topics?';
    }
    if (lowerQuestion.includes('pest') || lowerQuestion.includes('insect') || lowerQuestion.includes('armyworm')) {
      return 'For effective pest control:\n\n**Organic Methods:**\n- Neem oil spray (effective against many pests)\n- Companion planting (marigolds, garlic)\n- Encourage natural predators (birds, beneficial insects)\n- Crop rotation\n\n**For Fall Armyworm specifically:**\n- Early detection is crucial - scout your fields regularly\n- Apply biopesticides like Bt (Bacillus thuringiensis)\n- Use pheromone traps for monitoring\n- Hand-pick egg masses and young larvae\n\n**Chemical Control (last resort):**\n- Use recommended pesticides following label instructions\n- Rotate chemical classes to prevent resistance\n\nWould you like detailed instructions for any specific pest?';
    }
    if (lowerQuestion.includes('water') || lowerQuestion.includes('irrigation') || lowerQuestion.includes('dry')) {
      return 'Water management strategies for dry conditions:\n\n**Conservation Techniques:**\n1. Mulching - reduces evaporation by up to 70%\n2. Drip irrigation - 90% water efficiency\n3. Rainwater harvesting - collect and store for dry periods\n4. Drought-resistant varieties - consider hybrid seeds\n\n**Irrigation Best Practices:**\n- Water early morning or evening to minimize evaporation\n- Monitor soil moisture regularly\n- Apply water directly to root zones\n- Use moisture sensors for precision irrigation\n\n**Crop Selection:**\n- Choose crops suited to your rainfall patterns\n- Consider sorghum or millet for very dry areas\n\nWhat specific water management challenge are you facing?';
    }
    if (lowerQuestion.includes('soil') || lowerQuestion.includes('fertilizer')) {
      return 'Soil health and fertilization guidance:\n\n**Soil Testing:**\n- Test soil every 2-3 years\n- Check pH, nitrogen, phosphorus, and potassium levels\n- Contact your local agricultural extension office\n\n**Organic Matter:**\n- Add compost or manure (5-10 tons per hectare)\n- Practice green manuring with legumes\n- Avoid burning crop residues - incorporate them\n\n**Fertilizer Application:**\n- Use soil test results to determine needs\n- Split applications for better efficiency\n- Common recommendation: 60kg N, 60kg P2O5, 30kg K2O per hectare\n\n**Soil Conservation:**\n- Practice contour plowing on slopes\n- Use cover crops to prevent erosion\n- Implement crop rotation\n\nWould you like specific fertilizer recommendations for your crop?';
    }
    if (lowerQuestion.includes('weather') || lowerQuestion.includes('climate')) {
      return 'Weather and climate considerations:\n\n**Using Weather Data:**\n- Check 7-day forecasts before major farm activities\n- Use historical data to plan planting dates\n- Monitor rainfall patterns in your area\n\n**Climate Adaptation:**\n- Diversify crops to spread risk\n- Use early-maturing varieties in areas with short rains\n- Implement water conservation measures\n- Consider climate-smart agriculture practices\n\n**Seasonal Planning:**\n- Long rains (March-May): Main planting season\n- Short rains (October-December): Secondary season\n- Dry seasons: Focus on irrigation and conservation\n\nOur weather forecast feature provides localized predictions. Have you checked it recently?';
    }
    if (lowerQuestion.includes('disease')) {
      return 'Crop disease management:\n\n**Prevention:**\n- Use certified disease-free seeds\n- Practice crop rotation (3-4 year cycle)\n- Maintain proper spacing for air circulation\n- Remove and destroy infected plants\n\n**Common Diseases:**\n\n**Maize Lethal Necrosis (MLN):**\n- No cure once infected\n- Use resistant varieties\n- Control vectors (thrips, aphids)\n\n**Leaf Rust:**\n- Apply fungicides at first sign\n- Plant resistant varieties\n- Remove infected leaves\n\n**Bacterial Wilt:**\n- Practice crop rotation\n- Avoid waterlogging\n- Use disease-free planting material\n\nYou can use our AI Disease Detection feature to identify diseases from photos. Would you like more information on a specific disease?';
    }
    // Default response
    return "I'm here to help with your farming questions! I can provide advice on:\n\n- Crop management and planting techniques\n- Pest and disease control\n- Soil health and fertilization\n- Water management and irrigation\n- Weather and climate adaptation\n- Sustainable farming practices\n- Market information and pricing\n\nWhat specific topic would you like to explore? Feel free to ask detailed questions!";
  };
  const handleNewConversation = () => {
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: 'New Conversation',
      messages: [{
        id: '1',
        role: 'assistant',
        content: "Hello! I'm your AgriShield AI assistant. How can I help you today?",
        timestamp: new Date().toLocaleTimeString()
      }],
      timestamp: new Date().toISOString()
    };
    setCurrentConversation(newConversation);
  };
  const handleCopyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
    alert('Message copied to clipboard!');
  };
  const filteredArticles = knowledgeArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) || article.content.toLowerCase().includes(searchTerm.toLowerCase()) || article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  const categories = ['all', 'Crop Management', 'Pest Control', 'Soil Management', 'Water Management', 'Sustainability'];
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
            <div className="flex items-center">
              <Sparkles className="h-6 w-6 text-green-600 mr-2" />
              <h1 className="text-xl font-semibold">AI Knowledge Base</h1>
            </div>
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
            <button onClick={() => setActiveTab('chat')} className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${activeTab === 'chat' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
              <Bot className="h-5 w-5 inline mr-2" />
              AI Chat
            </button>
            <button onClick={() => setActiveTab('articles')} className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${activeTab === 'articles' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
              <BookOpen className="h-5 w-5 inline mr-2" />
              Knowledge Articles
            </button>
            <button onClick={() => setActiveTab('history')} className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${activeTab === 'history' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
              <Clock className="h-5 w-5 inline mr-2" />
              Chat History
            </button>
          </div>
          {/* AI Chat Tab */}
          {activeTab === 'chat' && <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Chat Area */}
              <div className="lg:col-span-3 bg-white rounded-lg shadow flex flex-col h-[calc(100vh-250px)]">
                <div className="p-4 border-b flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="bg-green-100 p-2 rounded-full">
                      <Bot className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="ml-3">
                      <h3 className="font-semibold">AgriShield AI Assistant</h3>
                      <p className="text-xs text-gray-500">
                        Always here to help
                      </p>
                    </div>
                  </div>
                  <button onClick={handleNewConversation} className="text-sm text-green-600 hover:text-green-700 font-medium">
                    New Chat
                  </button>
                </div>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {currentConversation.messages.map(message => <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`flex items-start space-x-3 max-w-3xl ${message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                        <div className={`flex-shrink-0 ${message.role === 'user' ? 'bg-green-600' : 'bg-gray-200'} p-2 rounded-full`}>
                          {message.role === 'user' ? <UserIcon className="h-5 w-5 text-white" /> : <Bot className="h-5 w-5 text-gray-700" />}
                        </div>
                        <div className={`${message.role === 'user' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-900'} rounded-lg p-4`}>
                          <p className="whitespace-pre-line">
                            {message.content}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs opacity-70">
                              {message.timestamp}
                            </span>
                            {message.role === 'assistant' && <div className="flex space-x-2">
                                <button onClick={() => handleCopyMessage(message.content)} className="text-xs hover:opacity-80" title="Copy message">
                                  <Copy className="h-3 w-3" />
                                </button>
                                <button className="text-xs hover:opacity-80" title="Helpful">
                                  <ThumbsUp className="h-3 w-3" />
                                </button>
                                <button className="text-xs hover:opacity-80" title="Not helpful">
                                  <ThumbsDown className="h-3 w-3" />
                                </button>
                              </div>}
                          </div>
                        </div>
                      </div>
                    </div>)}
                  {isTyping && <div className="flex justify-start">
                      <div className="flex items-start space-x-3">
                        <div className="bg-gray-200 p-2 rounded-full">
                          <Bot className="h-5 w-5 text-gray-700" />
                        </div>
                        <div className="bg-gray-100 rounded-lg p-4">
                          <div className="flex space-x-2">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                          </div>
                        </div>
                      </div>
                    </div>}
                  <div ref={messagesEndRef} />
                </div>
                {/* Input Area */}
                <div className="p-4 border-t">
                  <form onSubmit={handleSendMessage} className="flex space-x-3">
                    <input type="text" value={inputMessage} onChange={e => setInputMessage(e.target.value)} placeholder="Ask me anything about farming..." className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                    <button type="submit" disabled={!inputMessage.trim()} className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-500 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center">
                      <Send className="h-5 w-5" />
                    </button>
                  </form>
                  <p className="text-xs text-gray-500 mt-2">
                    AI responses are generated based on agricultural best
                    practices and may require verification for your specific
                    situation.
                  </p>
                </div>
              </div>
              {/* Quick Topics */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow p-4">
                  <h3 className="font-semibold mb-4">Quick Topics</h3>
                  <div className="space-y-2">
                    <button onClick={() => setInputMessage('How do I plant maize successfully?')} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm transition-colors duration-200">
                      Maize Planting Guide
                    </button>
                    <button onClick={() => setInputMessage('How do I control fall armyworm?')} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm transition-colors duration-200">
                      Pest Control Tips
                    </button>
                    <button onClick={() => setInputMessage('What are the best irrigation methods?')} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm transition-colors duration-200">
                      Irrigation Methods
                    </button>
                    <button onClick={() => setInputMessage('How do I improve soil health?')} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm transition-colors duration-200">
                      Soil Health
                    </button>
                    <button onClick={() => setInputMessage('What crops are best for dry conditions?')} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm transition-colors duration-200">
                      Drought-Resistant Crops
                    </button>
                  </div>
                </div>
              </div>
            </div>}
          {/* Knowledge Articles Tab */}
          {activeTab === 'articles' && <>
              {/* Search and Filters */}
              <div className="mb-6 flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input type="text" placeholder="Search articles..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                </div>
              </div>
              {/* Category Filters */}
              <div className="mb-6 flex flex-wrap gap-2">
                {categories.map(category => <button key={category} onClick={() => setSelectedCategory(category)} className={`px-4 py-2 rounded-full capitalize transition-colors duration-200 ${selectedCategory === category ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
                    {category}
                  </button>)}
              </div>
              {/* Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map(article => <div key={article.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-200 p-6 cursor-pointer">
                    <div className="flex items-start justify-between mb-3">
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        {article.category}
                      </span>
                      <BookOpen className="h-5 w-5 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{article.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {article.content}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {article.tags.map((tag, index) => <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          #{tag}
                        </span>)}
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{article.views} views</span>
                      <div className="flex items-center">
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        <span>{article.helpful} helpful</span>
                      </div>
                    </div>
                  </div>)}
              </div>
            </>}
          {/* Chat History Tab */}
          {activeTab === 'history' && <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b">
                <h3 className="text-lg font-bold">Conversation History</h3>
              </div>
              <div className="divide-y">
                {conversationHistory.map(conversation => <div key={conversation.id} className="p-6 hover:bg-gray-50 cursor-pointer transition-colors duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">
                          {conversation.title}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {new Date(conversation.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 text-gray-600 hover:text-green-600">
                          <Download className="h-5 w-5" />
                        </button>
                        <button className="p-2 text-gray-600 hover:text-red-600">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>)}
              </div>
            </div>}
        </main>
      </div>
    </div>;
};