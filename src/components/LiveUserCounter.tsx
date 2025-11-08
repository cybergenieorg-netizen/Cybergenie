import React from 'react';
import { Users, Wifi, Activity } from 'lucide-react';
import { useRealTimeAPI } from '../hooks/useRealTimeAPI';

const LiveUserCounter: React.FC = () => {
  const { stats, isConnected, loading } = useRealTimeAPI();

  if (loading) {
    return (
      <div className="flex items-center space-x-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
        <span className="text-sm text-gray-600 dark:text-gray-400">Loading...</span>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2 px-3 py-1 bg-green-100 dark:bg-green-900/20 rounded-full">
      <div className="flex items-center space-x-1">
        <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
        <Wifi className={`h-3 w-3 ${isConnected ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}`} />
      </div>
      <div className="flex items-center space-x-1">
        <Users className="h-3 w-3 text-green-600 dark:text-green-400" />
        <span className="text-sm font-medium text-green-700 dark:text-green-300">
          {stats.activeUsers}
        </span>
      </div>
      <div className="flex items-center space-x-1">
        <Activity className="h-3 w-3 text-blue-600 dark:text-blue-400" />
        <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
          {stats.totalSessions}
        </span>
      </div>
    </div>
  );
};

export default LiveUserCounter;