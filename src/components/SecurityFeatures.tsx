import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Lock, 
  Eye, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Key,
  Fingerprint,
  Smartphone,
  Globe,
  Database,
  Activity,
  UserCheck,
  Settings,
  Bell,
  Zap
} from 'lucide-react';

interface SecurityFeature {
  id: string;
  name: string;
  description: string;
  status: 'enabled' | 'disabled' | 'warning';
  icon: React.ReactNode;
  category: 'authentication' | 'monitoring' | 'protection' | 'privacy';
  level: 'basic' | 'advanced' | 'enterprise';
}

interface SecurityAlert {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: string;
  action?: string;
}

const SecurityFeatures: React.FC = () => {
  const [securityFeatures, setSecurityFeatures] = useState<SecurityFeature[]>([]);
  const [securityAlerts, setSecurityAlerts] = useState<SecurityAlert[]>([]);
  const [securityScore, setSecurityScore] = useState(85);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    // Initialize security features
    const features: SecurityFeature[] = [
      {
        id: 'two-factor-auth',
        name: 'Two-Factor Authentication',
        description: 'Add an extra layer of security to your account',
        status: 'enabled',
        icon: <Smartphone className="h-5 w-5" />,
        category: 'authentication',
        level: 'basic'
      },
      {
        id: 'biometric-auth',
        name: 'Biometric Authentication',
        description: 'Use fingerprint or face recognition for secure access',
        status: 'disabled',
        icon: <Fingerprint className="h-5 w-5" />,
        category: 'authentication',
        level: 'advanced'
      },
      {
        id: 'real-time-monitoring',
        name: 'Real-time Threat Monitoring',
        description: 'Continuous monitoring for suspicious activities',
        status: 'enabled',
        icon: <Activity className="h-5 w-5" />,
        category: 'monitoring',
        level: 'basic'
      },
      {
        id: 'advanced-firewall',
        name: 'Advanced Firewall Protection',
        description: 'AI-powered firewall with machine learning detection',
        status: 'enabled',
        icon: <Shield className="h-5 w-5" />,
        category: 'protection',
        level: 'enterprise'
      },
      {
        id: 'data-encryption',
        name: 'End-to-End Encryption',
        description: 'All data encrypted with AES-256 encryption',
        status: 'enabled',
        icon: <Lock className="h-5 w-5" />,
        category: 'privacy',
        level: 'basic'
      },
      {
        id: 'vpn-protection',
        name: 'VPN Protection',
        description: 'Secure VPN tunnel for all communications',
        status: 'warning',
        icon: <Globe className="h-5 w-5" />,
        category: 'protection',
        level: 'advanced'
      },
      {
        id: 'secure-backup',
        name: 'Secure Data Backup',
        description: 'Automated encrypted backups to secure cloud storage',
        status: 'enabled',
        icon: <Database className="h-5 w-5" />,
        category: 'privacy',
        level: 'advanced'
      },
      {
        id: 'behavioral-analysis',
        name: 'Behavioral Analysis',
        description: 'AI-powered user behavior analysis for anomaly detection',
        status: 'enabled',
        icon: <Eye className="h-5 w-5" />,
        category: 'monitoring',
        level: 'enterprise'
      }
    ];

    setSecurityFeatures(features);

    // Initialize security alerts
    const alerts: SecurityAlert[] = [
      {
        id: '1',
        type: 'success',
        title: 'Security Scan Complete',
        message: 'No threats detected in the latest security scan',
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        action: 'View Report'
      },
      {
        id: '2',
        type: 'warning',
        title: 'VPN Connection Unstable',
        message: 'VPN connection has been intermittent. Consider switching servers.',
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        action: 'Fix Now'
      },
      {
        id: '3',
        type: 'info',
        title: 'Security Update Available',
        message: 'A new security update is available for your system',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        action: 'Update'
      }
    ];

    setSecurityAlerts(alerts);
  }, []);

  const toggleFeature = (featureId: string) => {
    setSecurityFeatures(prev => prev.map(feature => {
      if (feature.id === featureId) {
        const newStatus = feature.status === 'enabled' ? 'disabled' : 'enabled';
        return { ...feature, status: newStatus };
      }
      return feature;
    }));

    // Update security score based on enabled features (use updated state)
    setTimeout(() => {
      setSecurityFeatures(currentFeatures => {
        const enabledFeatures = currentFeatures.filter(f => f.status === 'enabled').length;
        const totalFeatures = currentFeatures.length;
        setSecurityScore(Math.round((enabledFeatures / totalFeatures) * 100));
        return currentFeatures;
      });
    }, 0);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'enabled':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'disabled':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      default:
        return <XCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'enabled':
        return 'bg-green-100 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'disabled':
        return 'bg-red-100 dark:bg-red-900/20 border-red-200 dark:border-red-800';
      case 'warning':
        return 'bg-yellow-100 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800';
      default:
        return 'bg-gray-100 dark:bg-gray-900/20 border-gray-200 dark:border-gray-800';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'info':
        return <Bell className="h-5 w-5 text-blue-500" />;
      default:
        return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };

  const categories = [
    { id: 'all', name: 'All Features', icon: <Settings className="h-4 w-4" /> },
    { id: 'authentication', name: 'Authentication', icon: <Key className="h-4 w-4" /> },
    { id: 'monitoring', name: 'Monitoring', icon: <Eye className="h-4 w-4" /> },
    { id: 'protection', name: 'Protection', icon: <Shield className="h-4 w-4" /> },
    { id: 'privacy', name: 'Privacy', icon: <Lock className="h-4 w-4" /> }
  ];

  const filteredFeatures = selectedCategory === 'all' 
    ? securityFeatures 
    : securityFeatures.filter(feature => feature.category === selectedCategory);

  const securityScoreColor = securityScore >= 90 ? 'text-green-500' : 
                            securityScore >= 70 ? 'text-yellow-500' : 'text-red-500';

  return (
    <div className="space-y-6">
      {/* Security Score Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Security Center</h2>
            <p className="text-indigo-100">
              Manage your security features and monitor threats in real-time
            </p>
          </div>
          <div className="text-center">
            <div className={`text-4xl font-bold ${securityScoreColor}`}>
              {securityScore}
            </div>
            <div className="text-sm text-indigo-100">Security Score</div>
            <div className="mt-2">
              <Zap className="h-8 w-8 mx-auto opacity-80" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
      >
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {category.icon}
              <span className="ml-2">{category.name}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Security Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFeatures.map((feature, index) => (
          <motion.div
            key={feature.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className={`rounded-lg border-2 p-6 transition-all hover:shadow-lg ${getStatusColor(feature.status)}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white dark:bg-gray-800 rounded-lg">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {feature.name}
                  </h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    feature.level === 'basic' ? 'bg-blue-100 text-blue-800' :
                    feature.level === 'advanced' ? 'bg-purple-100 text-purple-800' :
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {feature.level}
                  </span>
                </div>
              </div>
              {getStatusIcon(feature.status)}
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
              {feature.description}
            </p>
            
            <button
              onClick={() => toggleFeature(feature.id)}
              className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center ${
                feature.status === 'enabled'
                  ? 'bg-red-600 text-white hover:bg-red-700 shadow-md hover:shadow-lg'
                  : 'bg-green-600 text-white hover:bg-green-700 shadow-md hover:shadow-lg'
              }`}
            >
              <div className="flex items-center">
                {feature.status === 'enabled' ? (
                  <>
                    <XCircle className="h-4 w-4 mr-2" />
                    Disable
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Enable
                  </>
                )}
              </div>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Security Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recent Security Alerts
        </h3>
        <div className="space-y-4">
          {securityAlerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start space-x-4 p-4 border dark:border-gray-700 rounded-lg"
            >
              {getAlertIcon(alert.type)}
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 dark:text-white">
                  {alert.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  {alert.message}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {new Date(alert.timestamp).toLocaleString()}
                </p>
              </div>
              {alert.action && (
                <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
                  {alert.action}
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Security Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-6 text-white"
      >
        <h3 className="text-lg font-semibold mb-4">Security Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3">
            <UserCheck className="h-5 w-5" />
            <span className="text-sm">Enable biometric authentication for enhanced security</span>
          </div>
          <div className="flex items-center space-x-3">
            <Globe className="h-5 w-5" />
            <span className="text-sm">Configure VPN for secure browsing</span>
          </div>
          <div className="flex items-center space-x-3">
            <Database className="h-5 w-5" />
            <span className="text-sm">Set up automated security backups</span>
          </div>
          <div className="flex items-center space-x-3">
            <Eye className="h-5 w-5" />
            <span className="text-sm">Review security logs regularly</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SecurityFeatures;