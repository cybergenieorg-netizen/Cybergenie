import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  AlertTriangle, 
  Activity, 
  Globe, 
  Users, 
  Eye, 
  Lock, 
  Zap,
  TrendingUp,
  Server,
  Wifi,
  Database,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';
import ThreatCounter from './ThreatCounter';

interface ThreatAlert {
  id: string;
  type: 'malware' | 'phishing' | 'ddos' | 'intrusion' | 'data_breach';
  severity: 'low' | 'medium' | 'high' | 'critical';
  source: string;
  target: string;
  timestamp: Date;
  status: 'active' | 'mitigated' | 'investigating';
  description: string;
}

interface SystemMetrics {
  cpuUsage: number;
  memoryUsage: number;
  networkTraffic: number;
  threatLevel: number;
  systemHealth: 'excellent' | 'good' | 'warning' | 'critical';
}

const CyberSecurityDashboard: React.FC = () => {
  const [threatAlerts, setThreatAlerts] = useState<ThreatAlert[]>([]);
  const [systemMetrics, setSystemMetrics] = useState<SystemMetrics>({
    cpuUsage: 0,
    memoryUsage: 0,
    networkTraffic: 0,
    threatLevel: 0,
    systemHealth: 'excellent'
  });

  // Simulate real-time threat alerts
  useEffect(() => {
    const generateThreatAlert = (): ThreatAlert => {
      const types: ThreatAlert['type'][] = ['malware', 'phishing', 'ddos', 'intrusion', 'data_breach'];
      const severities: ThreatAlert['severity'][] = ['low', 'medium', 'high', 'critical'];
      const sources = ['192.168.1.100', '10.0.0.45', 'external.threat.com', 'suspicious.domain.net'];
      const targets = ['web-server-01', 'database-cluster', 'email-gateway', 'user-endpoint'];
      const statuses: ThreatAlert['status'][] = ['active', 'mitigated', 'investigating'];

      return {
        id: `threat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        type: types[Math.floor(Math.random() * types.length)],
        severity: severities[Math.floor(Math.random() * severities.length)],
        source: sources[Math.floor(Math.random() * sources.length)],
        target: targets[Math.floor(Math.random() * targets.length)],
        timestamp: new Date(),
        status: statuses[Math.floor(Math.random() * statuses.length)],
        description: 'Automated threat detection system identified suspicious activity'
      };
    };

    // Initial alerts
    const initialAlerts = Array.from({ length: 5 }, generateThreatAlert);
    setThreatAlerts(initialAlerts);

    // Real-time alert generation
    const alertInterval = setInterval(() => {
      const newAlert = generateThreatAlert();
      setThreatAlerts(prev => [newAlert, ...prev.slice(0, 9)]); // Keep last 10 alerts
    }, 8000); // New alert every 8 seconds

    return () => clearInterval(alertInterval);
  }, []);

  // Simulate system metrics updates
  useEffect(() => {
    const updateMetrics = () => {
      setSystemMetrics({
        cpuUsage: Math.floor(Math.random() * 30) + 20, // 20-50%
        memoryUsage: Math.floor(Math.random() * 40) + 30, // 30-70%
        networkTraffic: Math.floor(Math.random() * 80) + 20, // 20-100%
        threatLevel: Math.floor(Math.random() * 25) + 5, // 5-30%
        systemHealth: Math.random() > 0.8 ? 'warning' : 'excellent'
      });
    };

    updateMetrics();
    const metricsInterval = setInterval(updateMetrics, 3000);
    return () => clearInterval(metricsInterval);
  }, []);

  const getThreatIcon = (type: string) => {
    switch (type) {
      case 'malware':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'phishing':
        return <Eye className="h-5 w-5 text-orange-500" />;
      case 'ddos':
        return <Activity className="h-5 w-5 text-purple-500" />;
      case 'intrusion':
        return <Lock className="h-5 w-5 text-yellow-500" />;
      case 'data_breach':
        return <Database className="h-5 w-5 text-red-600" />;
      default:
        return <Shield className="h-5 w-5 text-gray-500" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-600/20 border-red-500/50 text-red-300';
      case 'high':
        return 'bg-orange-600/20 border-orange-500/50 text-orange-300';
      case 'medium':
        return 'bg-yellow-600/20 border-yellow-500/50 text-yellow-300';
      case 'low':
        return 'bg-green-600/20 border-green-500/50 text-green-300';
      default:
        return 'bg-gray-600/20 border-gray-500/50 text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <AlertTriangle className="h-4 w-4 text-red-400 animate-pulse" />;
      case 'mitigated':
        return <CheckCircle className="h-4 w-4 text-green-400" />;
      case 'investigating':
        return <Activity className="h-4 w-4 text-yellow-400 animate-spin" />;
      default:
        return <XCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'excellent':
        return 'text-green-400';
      case 'good':
        return 'text-blue-400';
      case 'warning':
        return 'text-yellow-400';
      case 'critical':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Threat Counter Section */}
      <ThreatCounter />

      {/* System Metrics Dashboard */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            System Performance Metrics
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* CPU Usage */}
            <div className="bg-black/40 backdrop-blur-lg rounded-xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <Server className="h-6 w-6 text-blue-400" />
                <span className="text-blue-400 text-sm font-medium">CPU</span>
              </div>
              <div className="text-2xl font-bold text-white mb-2">
                {systemMetrics.cpuUsage}%
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${systemMetrics.cpuUsage}%` }}
                  transition={{ duration: 1 }}
                  className="bg-blue-500 h-2 rounded-full"
                />
              </div>
            </div>

            {/* Memory Usage */}
            <div className="bg-black/40 backdrop-blur-lg rounded-xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <Database className="h-6 w-6 text-green-400" />
                <span className="text-green-400 text-sm font-medium">MEMORY</span>
              </div>
              <div className="text-2xl font-bold text-white mb-2">
                {systemMetrics.memoryUsage}%
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${systemMetrics.memoryUsage}%` }}
                  transition={{ duration: 1 }}
                  className="bg-green-500 h-2 rounded-full"
                />
              </div>
            </div>

            {/* Network Traffic */}
            <div className="bg-black/40 backdrop-blur-lg rounded-xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <Wifi className="h-6 w-6 text-purple-400" />
                <span className="text-purple-400 text-sm font-medium">NETWORK</span>
              </div>
              <div className="text-2xl font-bold text-white mb-2">
                {systemMetrics.networkTraffic}%
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${systemMetrics.networkTraffic}%` }}
                  transition={{ duration: 1 }}
                  className="bg-purple-500 h-2 rounded-full"
                />
              </div>
            </div>

            {/* System Health */}
            <div className="bg-black/40 backdrop-blur-lg rounded-xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <Shield className="h-6 w-6 text-cyan-400" />
                <span className="text-cyan-400 text-sm font-medium">HEALTH</span>
              </div>
              <div className={`text-xl font-bold mb-2 capitalize ${getHealthColor(systemMetrics.systemHealth)}`}>
                {systemMetrics.systemHealth}
              </div>
              <div className="flex items-center">
                <div className={`w-2 h-2 rounded-full mr-2 ${
                  systemMetrics.systemHealth === 'excellent' ? 'bg-green-400 animate-pulse' :
                  systemMetrics.systemHealth === 'good' ? 'bg-blue-400' :
                  systemMetrics.systemHealth === 'warning' ? 'bg-yellow-400 animate-pulse' :
                  'bg-red-400 animate-pulse'
                }`}></div>
                <span className="text-gray-300 text-sm">All systems operational</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Live Threat Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="bg-black/40 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <AlertTriangle className="h-6 w-6 text-red-400 mr-3" />
              <h3 className="text-2xl font-bold text-white">Live Threat Alerts</h3>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
              <span className="text-red-400 text-sm font-medium">MONITORING</span>
            </div>
          </div>

          <div className="space-y-4 max-h-96 overflow-y-auto">
            {threatAlerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-xl border ${getSeverityColor(alert.severity)} backdrop-blur-sm`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    {getThreatIcon(alert.type)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-white capitalize">
                          {alert.type.replace('_', ' ')}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium uppercase ${
                          alert.severity === 'critical' ? 'bg-red-600 text-white' :
                          alert.severity === 'high' ? 'bg-orange-600 text-white' :
                          alert.severity === 'medium' ? 'bg-yellow-600 text-black' :
                          'bg-green-600 text-white'
                        }`}>
                          {alert.severity}
                        </span>
                      </div>
                      <p className="text-gray-300 text-sm mb-2">
                        {alert.description}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-gray-400">
                        <span>Source: {alert.source}</span>
                        <span>Target: {alert.target}</span>
                        <span>Time: {alert.timestamp.toLocaleTimeString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {getStatusIcon(alert.status)}
                    <span className="ml-2 text-xs text-gray-400 capitalize">
                      {alert.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Security Operations Center */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Threat Map */}
          <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
            <div className="flex items-center mb-6">
              <Globe className="h-6 w-6 text-cyan-400 mr-3" />
              <h3 className="text-xl font-bold text-white">Global Threat Map</h3>
            </div>
            <div className="relative h-64 bg-gradient-to-br from-blue-900/50 to-purple-900/50 rounded-xl overflow-hidden">
              {/* Simulated world map with threat indicators */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Globe className="h-16 w-16 text-cyan-400 mx-auto mb-4 animate-pulse" />
                  <p className="text-cyan-300 text-lg font-semibold">
                    {(12456 + Math.floor(Math.random() * 100)).toLocaleString()}
                  </p>
                  <p className="text-cyan-400 text-sm">Active Global Threats</p>
                </div>
              </div>
              
              {/* Animated threat indicators */}
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.2, repeat: Infinity, repeatDelay: 3 }}
                  className="absolute w-3 h-3 bg-red-500 rounded-full animate-pulse"
                  style={{
                    left: `${Math.random() * 80 + 10}%`,
                    top: `${Math.random() * 60 + 20}%`
                  }}
                />
              ))}
            </div>
          </div>

          {/* Security Status */}
          <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
            <div className="flex items-center mb-6">
              <Shield className="h-6 w-6 text-green-400 mr-3" />
              <h3 className="text-xl font-bold text-white">Security Status</h3>
            </div>
            
            <div className="space-y-6">
              {/* Firewall Status */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Lock className="h-5 w-5 text-green-400 mr-3" />
                  <span className="text-white">Firewall</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  <span className="text-green-400 text-sm">ACTIVE</span>
                </div>
              </div>

              {/* Intrusion Detection */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Eye className="h-5 w-5 text-blue-400 mr-3" />
                  <span className="text-white">Intrusion Detection</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  <span className="text-green-400 text-sm">MONITORING</span>
                </div>
              </div>

              {/* Antivirus */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Shield className="h-5 w-5 text-purple-400 mr-3" />
                  <span className="text-white">Antivirus Engine</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  <span className="text-green-400 text-sm">UPDATED</span>
                </div>
              </div>

              {/* VPN Status */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Wifi className="h-5 w-5 text-cyan-400 mr-3" />
                  <span className="text-white">VPN Protection</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                  <span className="text-green-400 text-sm">CONNECTED</span>
                </div>
              </div>

              {/* Threat Intelligence */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <TrendingUp className="h-5 w-5 text-orange-400 mr-3" />
                  <span className="text-white">Threat Intelligence</span>
                </div>
                <div className="flex items-center">
                  <Activity className="h-4 w-4 text-orange-400 mr-2 animate-pulse" />
                  <span className="text-orange-400 text-sm">UPDATING</span>
                </div>
              </div>

              {/* Overall Security Score */}
              <div className="mt-8 p-4 bg-gradient-to-r from-green-600/20 to-blue-600/20 rounded-xl border border-green-500/30">
                <div className="flex items-center justify-between">
                  <span className="text-white font-semibold">Overall Security Score</span>
                  <span className="text-2xl font-bold text-green-400">98/100</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3 mt-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '98%' }}
                    transition={{ duration: 2, delay: 1 }}
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Command Center Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-center mt-16"
        >
          <div className="flex items-center justify-center space-x-8 text-sm text-gray-400">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              <span>Last Updated: {new Date().toLocaleTimeString()}</span>
            </div>
            <div className="flex items-center">
              <Activity className="h-4 w-4 mr-2" />
              <span>Refresh Rate: 3s</span>
            </div>
            <div className="flex items-center">
              <Zap className="h-4 w-4 mr-2" />
              <span>AI Engine: Active</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CyberSecurityDashboard;