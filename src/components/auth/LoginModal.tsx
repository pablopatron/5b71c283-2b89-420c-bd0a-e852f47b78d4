import React, { useState } from 'react';
import { X } from 'lucide-react';
import { User } from '../../App';
interface LoginModalProps {
  onClose: () => void;
  onLogin: (user: User) => void;
}
export const LoginModal: React.FC<LoginModalProps> = ({
  onClose,
  onLogin
}) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo login - check if admin credentials
    const isAdmin = email === 'admin@agrishield.co.ke' && password === 'admin123';
    const userData: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: isLogin ? isAdmin ? 'Admin User' : 'John Kimani' : name,
      email: email,
      role: isAdmin ? 'admin' : 'farmer',
      avatar: isAdmin ? 'https://randomuser.me/api/portraits/men/1.jpg' : 'https://randomuser.me/api/portraits/men/32.jpg'
    };
    onLogin(userData);
    onClose();
  };
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md relative">
        <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-700" onClick={onClose}>
          <X className="h-6 w-6" />
        </button>
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">
            {isLogin ? 'Login to AgriShield' : 'Create an Account'}
          </h2>
          <div className="flex mb-6">
            <button className={`flex-1 py-2 text-center ${isLogin ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700'} rounded-l-md`} onClick={() => setIsLogin(true)}>
              Login
            </button>
            <button className={`flex-1 py-2 text-center ${!isLogin ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700'} rounded-r-md`} onClick={() => setIsLogin(false)}>
              Register
            </button>
          </div>
          <form onSubmit={handleSubmit}>
            {!isLogin && <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                  Full Name
                </label>
                <input className="appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="name" type="text" placeholder="Enter your full name" value={name} onChange={e => setName(e.target.value)} required />
              </div>}
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                Email Address
              </label>
              <input className="appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                Password
              </label>
              <input className="appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            {!isLogin && <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="confirmPassword">
                  Confirm Password
                </label>
                <input className="appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="confirmPassword" type="password" placeholder="Confirm your password" required />
              </div>}
            {isLogin && <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded text-sm text-blue-700">
                <strong>Demo Credentials:</strong>
                <br />
                Admin: admin@agrishield.co.ke / admin123
                <br />
                Farmer: Any other email / any password
              </div>}
            <div className="flex items-center justify-between mb-6">
              {isLogin && <div className="flex items-center">
                  <input id="remember" type="checkbox" className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded" />
                  <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                    Remember me
                  </label>
                </div>}
              {isLogin && <a href="#" className="text-sm text-green-600 hover:text-green-500">
                  Forgot password?
                </a>}
            </div>
            <div>
              <button type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
                {isLogin ? 'Login' : 'Create Account'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>;
};