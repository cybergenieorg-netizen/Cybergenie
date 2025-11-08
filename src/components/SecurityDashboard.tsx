import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Users, 
  Eye, 
  AlertTriangle, 
  Lock, 
  Activity, 
  Globe, 
  TrendingUp,
  UserCheck,
  UserX,
  Clock,
  MapPin,
  Smartphone,
  Monitor,
  Tablet,
  RefreshCw,
  Download,
  Filter,
  Search
} from 'lucide-react';
import { useRealTimeEngagement } from '../hooks/useRealTimeEngagement';
import { Line, Doughnut, Bar } from 'react-chartjs-2';

interface SecurityMetrics {
  activeUsers: number;
  totalSessions: number;
  threatsBlocked: number;
  securityScore: number;
  suspiciousActivity: number;
  blockedIPs: number;
  failedLogins: number;
  securityAlerts: number;
}

interface UserActivity {
  id: string;
  type: 'login' | 'scan' | 'threat_detected' | 'suspicious_activity';
  user: string;
  location: string;
  timestamp: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  details: string;
}

const SecurityDashboard: React.FC = () => {
  const { realTimeStats, fetchRealTimeStats } = useRealTimeEngagement();
  const [securityMetrics, setSecurityMetrics] = useState<SecurityMetrics>({
    activeUsers: 0,
    totalSessions: 0,
    threatsBlocked: 0,
    securityScore: 95,
    suspiciousActivity: 0,
    blockedIPs: 0,
    failedLogins: 0,
    securityAlerts: 0
  });
  const [userActivities, setUserActivities] = useState<UserActivity[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [timeRange, setTimeRange] = useState('24h');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    fetchSecurityMetrics();
    const interval = setInterval(fetchSecurityMetrics, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, [timeRange]);

  const fetchSecurityMetrics = async () => {
    try {
      // Simulate fetching security metrics
      const mockMetrics: SecurityMetrics = {
        activeUsers: realTimeStats.active_users || Math.floor(Math.random() * 500) + 100,
        totalSessions: realTimeStats.total_sessions || Math.floor(Math.random() * 2000) + 500,
        threatsBlocked: Math.floor(Math.random() * 50) + 10,
        securityScore: Math.floor(Math.random() * 10) + 90,
        suspiciousActivity: Math.floor(Math.random() * 20) + 5,
        blockedIPs: Math.floor(Math.random() * 100) + 20,
        failedLogins: Math.floor(Math.random() * 30) + 5,
        securityAlerts: Math.floor(Math.random() * 15) + 2
      };

      setSecurityMetrics(mockMetrics);

      // Mock user activities
      const activities: UserActivity[] = [
        {
          id: '1',
          type: 'threat_detected',
          user: 'user@example.com',
          location: 'New York, US',
          timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
          severity: 'high',
          details: 'Phishing attempt blocked'
        },
        {
          id: '2',
          type: 'login',
          user: 'admin@company.com',
          location: 'London, UK',
          timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          severity: 'low',
          details: 'Successful login'
        },
        {
          id: '3',
          type: 'suspicious_activity',
          user: 'suspicious@domain.com',
          location: 'Unknown',
          timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
          severity: 'critical',
          details: 'Multiple failed login attempts'
        },
        {
          id: '4',
          type: 'scan',
          user: 'user2@example.com',
          location: 'Tokyo, JP',
          timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
          severity: 'medium',
          details: 'Malicious URL detected'
        }
      ];

      setUserActivities(activities);
    } catch (error) {
      console.error('Error fetching security metrics:', error);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchSecurityMetrics();
    await fetchRealTimeStats();
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'login':
        return <UserCheck className="h-4 w-4 text-green-500" />;
      case 'scan':
        return <Eye className="h-4 w-4 text-blue-500" />;
      case 'threat_detected':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'suspicious_activity':
        return <UserX className="h-4 w-4 text-orange-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      case 'high':
        return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'low':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const securityScoreColor = securityMetrics.securityScore >= 90 ? 'text-green-500' : 
                            securityMetrics.securityScore >= 70 ? 'text-yellow-500' : 'text-red-500';

  const filteredActivities = filterType === 'all' 
    ? userActivities 
    : userActivities.filter(activity => activity.type === filterType);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Security Dashboard
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Real-time security monitoring and user analytics
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 rounded-lg text-sm"
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Security Score Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-2">Overall Security Score</h3>
            <div className="flex items-center">
              <span className={`text-4xl font-bold ${securityScoreColor}`}>
                {securityMetrics.securityScore}
              </span>
              <span className="text-2xl ml-1">/100</span>
            </div>
            <p className="text-indigo-100 mt-2">
              {securityMetrics.securityScore >= 90 ? 'Excellent security posture' :
               securityMetrics.securityScore >= 70 ? 'Good security with room for improvement' :
               'Security needs attention'}
            </p>
          </div>
          <div className="text-right">
            <Shield className="h-16 w-16 opacity-80" />
          </div>
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            title: 'Active Users',
            value: securityMetrics.activeUsers.toLocaleString(),
            icon: <Users className="h-6 w-6 text-green-600" />,
            color: 'bg-green-100 dark:bg-green-900/20',
            change: '+12%',
            changeColor: 'text-green-600'
          },
          {
            title: 'Total Sessions',
            value: securityMetrics.totalSessions.toLocaleString(),
            icon: <Activity className="h-6 w-6 text-blue-600" />,
            color: 'bg-blue-100 dark:bg-blue-900/20',
            change: '+8%',
            changeColor: 'text-blue-600'
          },
          {
            title: 'Threats Blocked',
            value: securityMetrics.threatsBlocked.toLocaleString(),
            icon: <AlertTriangle className="h-6 w-6 text-red-600" />,
            color: 'bg-red-100 dark:bg-red-900/20',
            change: '-5%',
            changeColor: 'text-green-600'
          },
          {
            title: 'Security Alerts',
            value: securityMetrics.securityAlerts.toLocaleString(),
            icon: <Lock className="h-6 w-6 text-orange-600" />,
            color: 'bg-orange-100 dark:bg-orange-900/20',
            change: '+3%',
            changeColor: 'text-orange-600'
          }
        ].map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {metric.title}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {metric.value}
                </p>
                <p className={`text-sm ${metric.changeColor}`}>
                  {metric.change} from yesterday
                </p>
              </div>
              <div className={`p-3 rounded-lg ${metric.color}`}>
                {metric.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Activity Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            User Activity Trends
          </h3>
          <div className="h-64">
            <Line
              data={{
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                datasets: [
                  {
                    label: 'Active Users',
                    data: [120, 80, 150, 300, 250, 180],
                    borderColor: 'rgb(59, 130, 246)',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                  },
                  {
                    label: 'Security Events',
                    data: [5, 3, 8, 12, 10, 7],
                    borderColor: 'rgb(239, 68, 68)',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4,
                    fill: true
                  }
                ]
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'top'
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
        </motion.div>

        {/* Device Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Device Distribution
          </h3>
          <div className="h-64">
            <Doughnut
              data={{
                labels: ['Desktop', 'Mobile', 'Tablet'],
                datasets: [{
                  data: [45, 35, 20],
                  backgroundColor: [
                    '#3B82F6',
                    '#10B981',
                    '#F59E0B'
                  ],
                  borderWidth: 2,
                  borderColor: '#ffffff'
                }]
              }}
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
        </motion.div>
      </div>

      {/* Real-time Activity Feed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Real-time Security Activity
          </h3>
          <div className="flex items-center space-x-4">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 rounded-lg text-sm"
            >
              <option value="all">All Activities</option>
              <option value="login">Logins</option>
              <option value="scan">Scans</option>
              <option value="threat_detected">Threats</option>
              <option value="suspicious_activity">Suspicious</option>
            </select>
            <div className="flex items-center text-green-500">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2" />
              <span className="text-sm">Live</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredActivities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 border dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              <div className="flex items-center space-x-4">
                {getActivityIcon(activity.type)}
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {activity.user}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(activity.severity)}`}>
                      {activity.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {activity.details}
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400 mt-1">
                    <div className="flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {activity.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {new Date(activity.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Additional Security Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Blocked IPs
            </h3>
            <Lock className="h-5 w-5 text-red-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {securityMetrics.blockedIPs}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Malicious IPs blocked today
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Failed Logins
            </h3>
            <UserX className="h-5 w-5 text-orange-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {securityMetrics.failedLogins}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Failed login attempts today
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Suspicious Activity
            </h3>
            <AlertTriangle className="h-5 w-5 text-yellow-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {securityMetrics.suspiciousActivity}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Suspicious events detected
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SecurityDashboard;