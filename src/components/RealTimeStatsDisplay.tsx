import React from 'react';
import { Activity, Eye, TrendingUp, Users, Clock, MousePointer } from 'lucide-react';
import { useRealTimeAPI } from '../hooks/useRealTimeAPI';
import { motion } from 'framer-motion';

const RealTimeStatsDisplay: React.FC = () => {
  const { stats, isConnected, loading } = useRealTimeAPI();

  if (loading) {
    return (
      <div className="flex items-center space-x-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600" />
        <span className="text-sm text-gray-600 dark:text-gray-400">Loading stats...</span>
      </div>
    );
  }

  const statItems = [
    {
      icon: <Users className="h-4 w-4 text-green-600 dark:text-green-400" />,
      value: stats.activeUsers,
      label: 'Active'
    },
    {
      icon: <Activity className="h-4 w-4 text-blue-600 dark:text-blue-400" />,
      value: stats.totalSessions,
      label: 'Sessions'
    },
    {
      icon: <Eye className="h-4 w-4 text-purple-600 dark:text-purple-400" />,
      value: stats.pageViews,
      label: 'Views'
    },
    {
      icon: <TrendingUp className="h-4 w-4 text-orange-600 dark:text-orange-400" />,
      value: `${Math.round(stats.engagementScore)}%`,
      label: 'Engagement'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center space-x-4 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg"
    >
      <div className="flex items-center space-x-1">
        <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {isConnected ? 'Live' : 'Offline'}
        </span>
      </div>
      
      {statItems.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-center space-x-1"
        >
          {item.icon}
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {item.value}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {item.label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default RealTimeStatsDisplay;