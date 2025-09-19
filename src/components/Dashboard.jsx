import React from 'react';
import { useApp } from '../contexts/AppContext';
import { BarChart3, TrendingUp, Database, Clock } from 'lucide-react';

export default function Dashboard() {
  const { state } = useApp();

  const stats = [
    {
      title: 'Data Sources',
      value: state.dataSources.length,
      icon: Database,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Active Tasks',
      value: state.tasks.filter(task => task.status === 'active').length,
      icon: Clock,
      color: 'text-accent',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Insights Generated',
      value: state.queries.length,
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Monthly Queries',
      value: state.queries.filter(q => {
        const queryDate = new Date(q.timestamp);
        const now = new Date();
        return queryDate.getMonth() === now.getMonth() && queryDate.getFullYear() === now.getFullYear();
      }).length,
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-5xl font-bold text-gray-900 mb-2">Dashboard</h2>
        <p className="text-base leading-7 text-gray-600">
          Welcome back! Here's an overview of your data automation and insights.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="bg-surface rounded-lg shadow-card p-6 hover:shadow-hover transition-shadow"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <QuickActionCard
            title="Connect Data Source"
            description="Link your Google Sheets or upload CSV files"
            action="data-sources"
          />
          <QuickActionCard
            title="Create Automation"
            description="Set up recurring data analysis tasks"
            action="tasks"
          />
          <QuickActionCard
            title="Ask AI"
            description="Get instant insights from your data"
            action="insights"
          />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">Recent Activity</h3>
        {state.queries.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No recent activity. Start by connecting a data source!
          </p>
        ) : (
          <div className="space-y-3">
            {state.queries.slice(-5).reverse().map((query, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-md">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{query.question}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(query.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function QuickActionCard({ title, description, action }) {
  const { dispatch } = useApp();

  const handleClick = () => {
    dispatch({ type: 'SET_VIEW', payload: action });
  };

  return (
    <button
      onClick={handleClick}
      className="text-left p-4 border border-gray-200 rounded-md hover:border-primary hover:bg-primary/5 transition-colors"
    >
      <h4 className="text-sm font-medium text-gray-900 mb-1">{title}</h4>
      <p className="text-xs text-gray-600">{description}</p>
    </button>
  );
}