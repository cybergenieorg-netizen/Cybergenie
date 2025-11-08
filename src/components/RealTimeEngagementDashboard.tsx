import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Eye, 
  Clock, 
  MousePointer, 
  Smartphone, 
  Monitor, 
  Tablet,
  Globe,
  TrendingUp,
  Activity,
  BarChart3,
  PieChart,
  MapPin,
  Wifi,
  RefreshCw
} from 'lucide-react';
import { useRealTimeEngagement } from '../hooks/useRealTimeEngagement';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement
);

const RealTimeEngagementDashboard: React.FC = () => {
  const { realTimeStats, currentSession, fetchRealTimeStats } = useRealTimeEngagement();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchRealTimeStats();
    setTimeout(() => setRefreshing(false), 1000);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const getDeviceIcon = (device: string) => {
    switch (device.toLowerCase()) {
      case 'mobile':
        return <Smartphone className="h-4 w-4" />;
      case 'tablet':
        return <Tablet className="h-4 w-4" />;
      default:
        return <Monitor className="h-4 w-4" />;
    }
  };

  // Chart data for device breakdown
  const deviceChartData = {
    labels: realTimeStats.device_breakdown.map(d => d.device),
    datasets: [
      {
        data: realTimeStats.device_breakdown.map(d => d.count),
        backgroundColor: [
          '#3B82F6',
          '#10B981',
          '#F59E0B',
          '#EF4444',
          '#8B5CF6'
        ],
        borderWidth: 2,
        borderColor: '#ffffff'
      }
    ]
  };

  // Chart data for geographic distribution
  const geoChartData = {
    labels: realTimeStats.geographic_data.slice(0, 5).map(g => g.country),
    datasets: [
      {
        label: 'Users by Country',
        data: realTimeStats.geographic_data.slice(0, 5).map(g => g.users),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1
      }
    ]
  };

  const statCards = [
    {
      title: 'Active Users',
      value: realTimeStats.active_users,
      icon: <Users className="h-6 w-6 text-green-600" />,
      color: 'bg-green-100 dark:bg-green-900/20',
      change: '+12%',
      changeColor: 'text-green-600'
    },
    {
      title: 'Total Sessions',
      value: realTimeStats.total_sessions,
      icon: <Activity className="h-6 w-6 text-blue-600" />,
      color: 'bg-blue-100 dark:bg-blue-900/20',
      change: '+8%',
      changeColor: 'text-blue-600'
    },
    {
      title: 'Page Views',
      value: realTimeStats.page_views,
      icon: <Eye className="h-6 w-6 text-purple-600" />,
      color: 'bg-purple-100 dark:bg-purple-900/20',
      change: '+15%',
      changeColor: 'text-purple-600'
    },
    {
      title: 'Avg Session Time',
      value: formatTime(Math.round(realTimeStats.average_session_time)),
      icon: <Clock className="h-6 w-6 text-orange-600" />,
      color: 'bg-orange-100 dark:bg-orange-900/20',
      change: '+5%',
      changeColor: 'text-orange-600'
    },
    {
      title: 'Engagement Score',
      value: `${Math.round(realTimeStats.engagement_score)}%`,
      icon: <TrendingUp className="h-6 w-6 text-indigo-600" />,
      color: 'bg-indigo-100 dark:bg-indigo-900/20',
      change: '+3%',
      changeColor: 'text-indigo-600'
    },
    {
      title: 'Bounce Rate',
      value: `${Math.round(realTimeStats.bounce_rate)}%`,
      icon: <MousePointer className="h-6 w-6 text-red-600" />,
      color: 'bg-red-100 dark:bg-red-900/20',
      change: '-2%',
      changeColor: 'text-green-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Real-Time Engagement Dashboard
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Live user activity and engagement metrics
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Live</span>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Current Session Info */}
      {currentSession && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-6 text-white"
        >
          <h3 className="text-lg font-semibold mb-4">Your Current Session</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm opacity-80">Device</div>
              <div className="flex items-center">
                {getDeviceIcon(currentSession.device_info.device)}
                <span className="ml-2 capitalize">{currentSession.device_info.device}</span>
              </div>
            </div>
            <div>
              <div className="text-sm opacity-80">Browser</div>
              <div>{currentSession.device_info.browser}</div>
            </div>
            <div>
              <div className="text-sm opacity-80">Location</div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                {currentSession.location_info.country}
              </div>
            </div>
            <div>
              <div className="text-sm opacity-80">Session Time</div>
              <div>{formatTime(currentSession.engagement_metrics.time_spent)}</div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
                <p className={`text-sm ${stat.changeColor}`}>
                  {stat.change} from yesterday
                </p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Device Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Device Breakdown
            </h3>
            <PieChart className="h-5 w-5 text-gray-500" />
          </div>
          {realTimeStats.device_breakdown.length > 0 ? (
            <div className="h-64">
              <Doughnut 
                data={deviceChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'bottom'
                    }
                  }
                }}
              />
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              No data available
            </div>
          )}
        </motion.div>

        {/* Geographic Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Top Countries
            </h3>
            <BarChart3 className="h-5 w-5 text-gray-500" />
          </div>
          {realTimeStats.geographic_data.length > 0 ? (
            <div className="h-64">
              <Bar 
                data={geoChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false
                    }
                  },
                  scales: {
                    y: {
                      beginAtZero: true
                    }
                  }
                }}
              />
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              No data available
            </div>
          )}
        </motion.div>
      </div>

      {/* Detailed Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Browser Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Browser Statistics
          </h3>
          <div className="space-y-3">
            {realTimeStats.browser_stats.slice(0, 5).map((browser, index) => (
              <div key={browser.browser} className="flex items-center justify-between">
                <div className="flex items-center">
                  <Globe className="h-4 w-4 text-gray-500 mr-2" />
                  <span className="text-gray-900 dark:text-white">{browser.browser}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full"
                      style={{ 
                        width: `${(browser.count / Math.max(...realTimeStats.browser_stats.map(b => b.count))) * 100}%` 
                      }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400 w-8 text-right">
                    {browser.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Real-time Activity Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Live Activity
            </h3>
            <Wifi className="h-5 w-5 text-green-500" />
          </div>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {/* Mock activity feed - in production, this would come from real-time events */}
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-gray-600 dark:text-gray-400">
                New user from United States joined
              </span>
              <span className="text-xs text-gray-500">2s ago</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              <span className="text-gray-600 dark:text-gray-400">
                User completed security scan
              </span>
              <span className="text-xs text-gray-500">15s ago</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
              <span className="text-gray-600 dark:text-gray-400">
                Mobile user from Canada active
              </span>
              <span className="text-xs text-gray-500">32s ago</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-2 h-2 bg-orange-500 rounded-full" />
              <span className="text-gray-600 dark:text-gray-400">
                User downloaded security guide
              </span>
              <span className="text-xs text-gray-500">1m ago</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RealTimeEngagementDashboard;