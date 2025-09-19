import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { User, CreditCard, Bell, Shield, HelpCircle } from 'lucide-react';

export default function Settings() {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState('account');

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'help', label: 'Help', icon: HelpCircle },
  ];

  const subscriptionPlans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: ['5 queries per month', '1 data source', 'Basic automation'],
      current: state.subscriptionTier === 'free',
    },
    {
      name: 'Pro',
      price: '$19',
      period: 'per month',
      features: ['50 queries per month', 'Unlimited data sources', 'Advanced automation', 'Priority support'],
      current: state.subscriptionTier === 'pro',
    },
    {
      name: 'Business',
      price: '$49',
      period: 'per month',
      features: ['Unlimited queries', 'Unlimited data sources', 'Custom automation', 'Dedicated support', 'API access'],
      current: state.subscriptionTier === 'business',
    },
  ];

  const handlePlanChange = (planName) => {
    dispatch({ type: 'SET_SUBSCRIPTION', payload: planName.toLowerCase() });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-5xl font-bold text-gray-900 mb-2">Settings</h2>
        <p className="text-base leading-7 text-gray-600">
          Manage your account, billing, and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="bg-surface rounded-lg shadow-card p-4">
            <ul className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <li key={tab.id}>
                    <button
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-surface rounded-lg shadow-card p-6">
            {activeTab === 'account' && <AccountSettings />}
            {activeTab === 'billing' && <BillingSettings plans={subscriptionPlans} onPlanChange={handlePlanChange} />}
            {activeTab === 'notifications' && <NotificationSettings />}
            {activeTab === 'security' && <SecuritySettings />}
            {activeTab === 'help' && <HelpSettings />}
          </div>
        </div>
      </div>
    </div>
  );
}

function AccountSettings() {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-gray-900">Account Information</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            defaultValue="John Doe"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            defaultValue="john@example.com"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
        <input
          type="text"
          defaultValue="Acme Corp"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
        />
      </div>

      <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
        Save Changes
      </button>
    </div>
  );
}

function BillingSettings({ plans, onPlanChange }) {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-gray-900">Billing & Subscription</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`border rounded-lg p-4 ${
              plan.current ? 'border-primary bg-primary/5' : 'border-gray-200'
            }`}
          >
            <div className="text-center mb-4">
              <h4 className="text-lg font-semibold text-gray-900">{plan.name}</h4>
              <div className="mt-2">
                <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-600">/{plan.period}</span>
              </div>
            </div>
            
            <ul className="space-y-2 mb-4">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-center text-sm text-gray-600">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2"></div>
                  {feature}
                </li>
              ))}
            </ul>
            
            <button
              onClick={() => onPlanChange(plan.name)}
              disabled={plan.current}
              className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                plan.current
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-primary text-white hover:bg-primary/90'
              }`}
            >
              {plan.current ? 'Current Plan' : 'Upgrade'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotificationSettings() {
  const [notifications, setNotifications] = useState({
    taskCompletion: true,
    weeklyReports: true,
    errorAlerts: true,
    productUpdates: false,
  });

  const handleToggle = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-gray-900">Notification Preferences</h3>
      
      <div className="space-y-4">
        {Object.entries(notifications).map(([key, value]) => (
          <div key={key} className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-medium text-gray-900">
                {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
              </h4>
              <p className="text-sm text-gray-600">
                Get notified about {key.toLowerCase().replace(/([A-Z])/g, ' $1')}
              </p>
            </div>
            <button
              onClick={() => handleToggle(key)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                value ? 'bg-primary' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  value ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function SecuritySettings() {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-gray-900">Security</h3>
      
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-2">Change Password</h4>
          <div className="space-y-3">
            <input
              type="password"
              placeholder="Current password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
            />
            <input
              type="password"
              placeholder="New password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
            />
            <input
              type="password"
              placeholder="Confirm new password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
            />
          </div>
          <button className="mt-3 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
            Update Password
          </button>
        </div>

        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Two-Factor Authentication</h4>
          <p className="text-sm text-gray-600 mb-3">
            Add an extra layer of security to your account
          </p>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
            Enable 2FA
          </button>
        </div>
      </div>
    </div>
  );
}

function HelpSettings() {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold text-gray-900">Help & Support</h3>
      
      <div className="space-y-4">
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Documentation</h4>
          <p className="text-sm text-gray-600 mb-3">
            Learn how to make the most of InsightFlow AI
          </p>
          <button className="text-primary hover:text-primary/80 text-sm font-medium">
            View Documentation →
          </button>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Contact Support</h4>
          <p className="text-sm text-gray-600 mb-3">
            Get help from our support team
          </p>
          <button className="text-primary hover:text-primary/80 text-sm font-medium">
            Contact Support →
          </button>
        </div>

        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Feature Requests</h4>
          <p className="text-sm text-gray-600 mb-3">
            Suggest new features or improvements
          </p>
          <button className="text-primary hover:text-primary/80 text-sm font-medium">
            Submit Request →
          </button>
        </div>
      </div>
    </div>
  );
}