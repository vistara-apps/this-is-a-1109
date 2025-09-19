import React from 'react';
import { useApp } from '../contexts/AppContext';
import { 
  LayoutDashboard, 
  Database, 
  Calendar, 
  MessageSquare, 
  Settings,
  User,
  ChevronRight
} from 'lucide-react';

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'data-sources', label: 'Data Sources', icon: Database },
  { id: 'tasks', label: 'Automated Tasks', icon: Calendar },
  { id: 'insights', label: 'Ask AI', icon: MessageSquare },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function AppShell({ children }) {
  const { state, dispatch } = useApp();

  const handleNavigation = (viewId) => {
    dispatch({ type: 'SET_VIEW', payload: viewId });
  };

  return (
    <div className="min-h-screen bg-bg gradient-bg">
      {/* Header */}
      <header className="bg-surface shadow-card border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
              <h1 className="text-2xl font-semibold text-gray-900">InsightFlow AI</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
                {state.subscriptionTier.charAt(0).toUpperCase() + state.subscriptionTier.slice(1)} Plan
              </div>
              <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <nav className="bg-surface rounded-lg shadow-card p-4">
              <ul className="space-y-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = state.currentView === item.id;
                  
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => handleNavigation(item.id)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-primary text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </div>
                        {isActive && <ChevronRight className="w-4 h-4" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}