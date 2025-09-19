import React from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import DataSourceConnector from './components/DataSourceConnector';
import TaskScheduler from './components/TaskScheduler';
import QueryInput from './components/QueryInput';
import Settings from './components/Settings';

function AppContent() {
  const { state } = useApp();

  const renderCurrentView = () => {
    switch (state.currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'data-sources':
        return <DataSourceConnector />;
      case 'tasks':
        return <TaskScheduler />;
      case 'insights':
        return <QueryInput />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell>
      {renderCurrentView()}
    </AppShell>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;