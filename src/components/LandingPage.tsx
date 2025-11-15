import React, { useState } from 'react';
import { LoginModal } from './auth/LoginModal';
import { FeatureCard } from './shared/FeatureCard';
import { Leaf, CloudRain, Thermometer, AlertTriangle, Users, ShieldCheck } from 'lucide-react';
import { User } from '../App';
interface LandingPageProps {
  onLogin: (user: User) => void;
}
export const LandingPage: React.FC<LandingPageProps> = ({
  onLogin
}) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const features = [{
    title: 'AI Disease Prediction',
    description: 'Detect crop diseases with 95% accuracy using advanced AI models',
    icon: <Leaf className="h-8 w-8 text-green-600" />
  }, {
    title: 'IoT Environmental Monitoring',
    description: 'Real-time soil and environmental data from connected sensors',
    icon: <Thermometer className="h-8 w-8 text-amber-600" />
  }, {
    title: 'Weather Forecasting',
    description: 'Accurate weather predictions to plan farming activities',
    icon: <CloudRain className="h-8 w-8 text-blue-600" />
  }, {
    title: 'Situation Reporting',
    description: 'Report and receive alerts about local agricultural conditions',
    icon: <AlertTriangle className="h-8 w-8 text-yellow-600" />
  }, {
    title: 'Community Knowledge',
    description: 'Connect with other farmers and share sustainable practices',
    icon: <Users className="h-8 w-8 text-purple-600" />
  }, {
    title: 'Secure & Reliable',
    description: 'End-to-end encryption and offline functionality',
    icon: <ShieldCheck className="h-8 w-8 text-gray-600" />
  }];
  return <div className="w-full">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-700 to-green-900 text-white">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center">
            <Leaf className="h-8 w-8 mr-2" />
            <h1 className="text-2xl font-bold">AgriShield</h1>
          </div>
          <div className="space-x-4">
            <button className="px-4 py-2 bg-white text-green-700 rounded-md font-medium hover:bg-gray-100 transition" onClick={() => setShowLoginModal(true)}>
              Login
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-500 transition" onClick={() => setShowLoginModal(true)}>
              Register
            </button>
          </div>
        </div>
      </header>
      {/* Hero Section */}
      <section className="bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1932&q=80')] bg-cover bg-center">
        <div className="bg-black bg-opacity-50 text-white">
          <div className="container mx-auto px-4 py-24 md:py-32">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Intelligent Agricultural Monitoring for Kenya
              </h1>
              <p className="text-xl mb-8">
                Empowering small-scale farmers with AI-driven insights, IoT
                monitoring, and community knowledge for sustainable farming in
                Arid and Semi-Arid Lands.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-green-600 text-white rounded-md font-medium hover:bg-green-500 transition" onClick={() => setShowLoginModal(true)}>
                  Get Started
                </button>
                <button className="px-6 py-3 bg-white text-green-700 rounded-md font-medium hover:bg-gray-100 transition">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Comprehensive Farming Solutions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => <FeatureCard key={index} title={feature.title} description={feature.description} icon={feature.icon} />)}
          </div>
        </div>
      </section>
      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            How AgriShield Works
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center mb-12">
              <div className="md:w-1/2 mb-6 md:mb-0 md:pr-8">
                <img src="https://images.unsplash.com/photo-1581922814484-0b48460b7010?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&q=80" alt="Farmer using smartphone" className="rounded-lg shadow-lg w-full" />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-2xl font-bold mb-4">
                  Detect Crop Diseases Instantly
                </h3>
                <p className="text-gray-700 mb-4">
                  Simply take a photo of your crops and our AI system will
                  identify diseases with 95% accuracy, providing immediate
                  treatment recommendations.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <div className="bg-green-100 p-1 rounded-full mr-2">
                      <Leaf className="h-4 w-4 text-green-600" />
                    </div>
                    <span>Supports major Kenyan crops</span>
                  </li>
                  <li className="flex items-center">
                    <div className="bg-green-100 p-1 rounded-full mr-2">
                      <Leaf className="h-4 w-4 text-green-600" />
                    </div>
                    <span>Works offline when needed</span>
                  </li>
                  <li className="flex items-center">
                    <div className="bg-green-100 p-1 rounded-full mr-2">
                      <Leaf className="h-4 w-4 text-green-600" />
                    </div>
                    <span>Provides actionable recommendations</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col md:flex-row-reverse items-center">
              <div className="md:w-1/2 mb-6 md:mb-0 md:pl-8">
                <img src="https://images.unsplash.com/photo-1562157873-818bc0726f68?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&q=80" alt="IoT sensors in field" className="rounded-lg shadow-lg w-full" />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-2xl font-bold mb-4">
                  Monitor Your Farm in Real-Time
                </h3>
                <p className="text-gray-700 mb-4">
                  Connect IoT sensors to track soil moisture, temperature, and
                  light. Receive custom recommendations for irrigation and
                  fertilizer use.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <div className="bg-amber-100 p-1 rounded-full mr-2">
                      <Thermometer className="h-4 w-4 text-amber-600" />
                    </div>
                    <span>6-month battery life</span>
                  </li>
                  <li className="flex items-center">
                    <div className="bg-amber-100 p-1 rounded-full mr-2">
                      <Thermometer className="h-4 w-4 text-amber-600" />
                    </div>
                    <span>LoRaWAN or Bluetooth connectivity</span>
                  </li>
                  <li className="flex items-center">
                    <div className="bg-amber-100 p-1 rounded-full mr-2">
                      <Thermometer className="h-4 w-4 text-amber-600" />
                    </div>
                    <span>High accuracy (±3%)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16 bg-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Transform Your Farming?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of Kenyan farmers who are already using AgriShield to
            increase yields and adopt sustainable practices.
          </p>
          <button className="px-8 py-4 bg-white text-green-700 rounded-md font-bold text-lg hover:bg-gray-100 transition" onClick={() => setShowLoginModal(true)}>
            Get Started Now
          </button>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Leaf className="h-6 w-6 mr-2" />
                <h3 className="text-xl font-bold">AgriShield</h3>
              </div>
              <p className="text-gray-300">
                Intelligent agricultural monitoring and sustainability system
                for Kenya.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Disease Prediction</li>
                <li>Environmental Monitoring</li>
                <li>Weather Forecasting</li>
                <li>Situation Reporting</li>
                <li>Community Knowledge</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Documentation</li>
                <li>API Reference</li>
                <li>Support Center</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-300">
                <li>info@agrishield.co.ke</li>
                <li>+254 700 000 000</li>
                <li>Nairobi, Kenya</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 AgriShield. All rights reserved.</p>
          </div>
        </div>
      </footer>
      {/* Login Modal */}
      {showLoginModal && <LoginModal onClose={() => setShowLoginModal(false)} onLogin={onLogin} />}
    </div>;
};