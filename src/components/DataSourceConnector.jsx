import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Upload, FileText, ExternalLink, Plus, Check } from 'lucide-react';

export default function DataSourceConnector() {
  const { state, dispatch } = useApp();
  const [isConnecting, setIsConnecting] = useState(false);
  const [csvFile, setCsvFile] = useState(null);

  const handleGoogleSheetsConnect = () => {
    setIsConnecting(true);
    // Simulate OAuth flow
    setTimeout(() => {
      const newDataSource = {
        sourceId: Date.now().toString(),
        userId: 'user1',
        type: 'google-sheets',
        connectionDetails: {
          spreadsheetId: 'demo-sheet-123',
          name: 'Sales Data 2024',
          url: 'https://docs.google.com/spreadsheets/d/demo-sheet-123',
        },
        connectedAt: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_DATA_SOURCE', payload: newDataSource });
      setIsConnecting(false);
    }, 2000);
  };

  const handleCsvUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'text/csv') {
      setCsvFile(file);
      const newDataSource = {
        sourceId: Date.now().toString(),
        userId: 'user1',
        type: 'csv',
        connectionDetails: {
          fileName: file.name,
          size: file.size,
          lastModified: file.lastModified,
        },
        connectedAt: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_DATA_SOURCE', payload: newDataSource });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-5xl font-bold text-gray-900 mb-2">Data Sources</h2>
        <p className="text-base leading-7 text-gray-600">
          Connect your data sources to start automating insights and analysis.
        </p>
      </div>

      {/* Connection Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Google Sheets */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Google Sheets</h3>
              <p className="text-sm text-gray-600">Connect your Google Sheets for live data access</p>
            </div>
          </div>
          
          <button
            onClick={handleGoogleSheetsConnect}
            disabled={isConnecting}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isConnecting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Connecting...</span>
              </>
            ) : (
              <>
                <ExternalLink className="w-4 h-4" />
                <span>Connect Google Sheets</span>
              </>
            )}
          </button>
        </div>

        {/* CSV Upload */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Upload className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">CSV Upload</h3>
              <p className="text-sm text-gray-600">Upload CSV files for analysis</p>
            </div>
          </div>
          
          <label className="w-full flex items-center justify-center space-x-2 px-4 py-2 border-2 border-dashed border-gray-300 rounded-md hover:border-primary hover:bg-primary/5 cursor-pointer transition-colors">
            <Upload className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">Choose CSV file</span>
            <input
              type="file"
              accept=".csv"
              onChange={handleCsvUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Connected Sources */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">Connected Sources</h3>
        {state.dataSources.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No data sources connected yet. Connect your first source above!
          </p>
        ) : (
          <div className="space-y-3">
            {state.dataSources.map((source) => (
              <div key={source.sourceId} className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">
                      {source.type === 'google-sheets' ? source.connectionDetails.name : source.connectionDetails.fileName}
                    </h4>
                    <p className="text-xs text-gray-500">
                      {source.type === 'google-sheets' ? 'Google Sheets' : 'CSV File'} • 
                      Connected {new Date(source.connectedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {source.type === 'google-sheets' && (
                    <button className="p-2 text-gray-400 hover:text-gray-600">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}