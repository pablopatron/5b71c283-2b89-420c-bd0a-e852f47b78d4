import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ReportsPage } from './components/reports/ReportsPage';
import { DiseaseDetection } from './components/pages/DiseaseDetection';
import { IoTMonitoring } from './components/pages/IoTMonitoring';
import { WeatherForecast } from './components/pages/WeatherForecast';
import { AlertsPage } from './components/pages/AlertsPage';
import { CommunityPage } from './components/pages/CommunityPage';
import { SettingsPage } from './components/pages/SettingsPage';
import { AIKnowledgeBase } from './components/pages/AIKnowledgeBase';
export type UserRole = 'admin' | 'farmer' | 'guest';
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}
export function App() {
  const [user, setUser] = useState<User | null>(null);
  const handleLogin = (userData: User) => {
    setUser(userData);
  };
  const handleLogout = () => {
    setUser(null);
  };
  return <BrowserRouter>
      <Routes>
        <Route path="/" element={!user ? <LandingPage onLogin={handleLogin} /> : <Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={user ? <Dashboard user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/dashboard" replace />} />
        <Route path="/reports" element={user ? <ReportsPage user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/disease-detection" element={user ? <DiseaseDetection user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/iot-monitoring" element={user ? <IoTMonitoring user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/weather" element={user ? <WeatherForecast user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/alerts" element={user ? <AlertsPage user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/community" element={user ? <CommunityPage user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/ai-knowledge" element={user ? <AIKnowledgeBase user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
        <Route path="/settings" element={user ? <SettingsPage user={user} onLogout={handleLogout} /> : <Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>;
}