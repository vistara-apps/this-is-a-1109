import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Plus, Clock, Play, Pause, Trash2, Calendar } from 'lucide-react';

export default function TaskScheduler() {
  const { state, dispatch } = useApp();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    source: '',
    frequency: 'daily',
    operation: 'summarize',
  });

  const handleCreateTask = (e) => {
    e.preventDefault();
    const newTask = {
      taskId: Date.now().toString(),
      userId: 'user1',
      ...formData,
      status: 'active',
      lastRun: null,
      nextRun: getNextRunTime(formData.frequency),
      createdAt: new Date().toISOString(),
    };
    
    dispatch({ type: 'ADD_TASK', payload: newTask });
    setShowCreateForm(false);
    setFormData({ name: '', description: '', source: '', frequency: 'daily', operation: 'summarize' });
  };

  const getNextRunTime = (frequency) => {
    const now = new Date();
    switch (frequency) {
      case 'daily':
        now.setDate(now.getDate() + 1);
        break;
      case 'weekly':
        now.setDate(now.getDate() + 7);
        break;
      case 'monthly':
        now.setMonth(now.getMonth() + 1);
        break;
    }
    return now.toISOString();
  };

  const toggleTaskStatus = (taskId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'paused' : 'active';
    dispatch({
      type: 'UPDATE_TASK',
      payload: { taskId, status: newStatus },
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-5xl font-bold text-gray-900 mb-2">Automated Tasks</h2>
          <p className="text-base leading-7 text-gray-600">
            Create and manage automated data processing tasks.
          </p>
        </div>
        
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Task</span>
        </button>
      </div>

      {/* Create Task Form */}
      {showCreateForm && (
        <div className="bg-surface rounded-lg shadow-card p-6 animate-slide-up">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Create New Task</h3>
          <form onSubmit={handleCreateTask} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Task Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  placeholder="Weekly Sales Summary"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Data Source</label>
                <select
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  required
                >
                  <option value="">Select source</option>
                  {state.dataSources.map((source) => (
                    <option key={source.sourceId} value={source.sourceId}>
                      {source.type === 'google-sheets' ? source.connectionDetails.name : source.connectionDetails.fileName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                placeholder="Describe what this task should do..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Operation</label>
                <select
                  value={formData.operation}
                  onChange={(e) => setFormData({ ...formData, operation: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                >
                  <option value="summarize">Summarize Data</option>
                  <option value="trend-analysis">Trend Analysis</option>
                  <option value="anomaly-detection">Anomaly Detection</option>
                  <option value="report-generation">Generate Report</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Frequency</label>
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-4">
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
              >
                Create Task
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tasks List */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">Your Tasks</h3>
        {state.tasks.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No automated tasks yet. Create your first task above!
          </p>
        ) : (
          <div className="space-y-4">
            {state.tasks.map((task) => (
              <TaskCard key={task.taskId} task={task} onToggleStatus={toggleTaskStatus} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TaskCard({ task, onToggleStatus }) {
  const { state } = useApp();
  const dataSource = state.dataSources.find(ds => ds.sourceId === task.source);
  
  return (
    <div className="border border-gray-200 rounded-md p-4 hover:shadow-hover transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h4 className="text-lg font-medium text-gray-900">{task.name}</h4>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
              task.status === 'active' 
                ? 'bg-accent/10 text-accent' 
                : 'bg-gray-100 text-gray-600'
            }`}>
              {task.status}
            </span>
          </div>
          
          <p className="text-sm text-gray-600 mb-2">{task.description}</p>
          
          <div className="flex items-center space-x-4 text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>Runs {task.frequency}</span>
            </div>
            {dataSource && (
              <div className="flex items-center space-x-1">
                <span>Source:</span>
                <span className="font-medium">
                  {dataSource.type === 'google-sheets' ? dataSource.connectionDetails.name : dataSource.connectionDetails.fileName}
                </span>
              </div>
            )}
            {task.lastRun && (
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>Last run: {new Date(task.lastRun).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onToggleStatus(task.taskId, task.status)}
            className={`p-2 rounded-md transition-colors ${
              task.status === 'active'
                ? 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                : 'text-accent hover:text-accent/80 hover:bg-accent/10'
            }`}
          >
            {task.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          
          <button className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}