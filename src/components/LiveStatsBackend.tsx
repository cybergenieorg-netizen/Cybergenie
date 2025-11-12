import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, AlertTriangle, Shield, Activity, Eye, Globe } from 'lucide-react';
import { useBackendStats } from '../hooks/useBackendStats';

const LiveStatsBackend: React.FC = () => {
  const { stats, loading, error } = useBackendStats();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const useAnimatedCounter = (target: number, duration: number = 2000) => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
      if (!isVisible || !target) return;
      let startTime: number;
      let animationFrame: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCurrent(Math.floor(target * easeOutQuart));
        if (progress < 1) animationFrame = requestAnimationFrame(animate);
      };

      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }, [target, duration, isVisible]);

    return current;
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M+`;
    if (num >= 1000) return `${Math.floor(num / 1000)}K+`;
    return Math.floor(num).toString();
  };

  const usersCount = useAnimatedCounter(stats?.users_protected || 0);
  const threatsCount = useAnimatedCounter(stats?.threats_detected || 0);
  const activeThreatsCount = useAnimatedCounter(stats?.active_threats || 0);
  const attacksBlockedCount = useAnimatedCounter(stats?.attacks_blocked || 0);
  const scansCount = useAnimatedCounter(stats?.real_time_scans || 0);
  const countriesCount = useAnimatedCounter(stats?.countries_covered || 0);

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
        <p className="text-red-800 dark:text-red-300">Error loading stats: {error}</p>
      </div>
    );
  }

  const statsData = [
    {
      value: formatNumber(threatsCount),
      label: 'Threats Detected',
      icon: <AlertTriangle className="h-6 w-6" />,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-500/10',
      pulse: true,
      change: '+3 today'
    },
    {
      value: formatNumber(usersCount),
      label: 'Users Protected',
      icon: <Users className="h-6 w-6" />,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500/10',
      change: '+4 this hour'
    },
    {
      value: formatNumber(activeThreatsCount),
      label: 'Active Threats',
      icon: <Activity className="h-6 w-6" />,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-500/10',
      pulse: true,
      change: 'Live monitoring'
    },
    {
      value: formatNumber(attacksBlockedCount),
      label: 'Attacks Blocked',
      icon: <Shield className="h-6 w-6" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10',
      change: '+11 this minute'
    },
    {
      value: formatNumber(scansCount),
      label: 'Real-time Scans',
      icon: <Eye className="h-6 w-6" />,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10',
      change: 'Per minute rate'
    },
    {
      value: countriesCount.toString(),
      label: 'Global Coverage',
      icon: <Globe className="h-6 w-6" />,
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'bg-cyan-500/10',
      change: 'Worldwide reach'
    }
  ];

  return (
    <div className="w-full py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-green-600 dark:text-green-400 font-semibold text-sm">LIVE PROTECTION ACTIVE</span>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-xl ${stat.bgColor} border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow duration-300`}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5`}></div>

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                    <div className="text-white">{stat.icon}</div>
                  </div>
                  {stat.pulse && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {loading ? (
                      <div className="h-9 w-24 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
                    ) : (
                      stat.value
                    )}
                  </div>
                  <div className="text-sm font-medium text-gray-600 dark:text-gray-300">
                    {stat.label}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {stat.change}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2, delay: index * 0.1 }}
                    className={`h-full bg-gradient-to-r ${stat.color}`}
                  ></motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Last Updated */}
        {stats?.updated_at && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-6 text-sm text-gray-500 dark:text-gray-400"
          >
            Last updated: {new Date(stats.updated_at).toLocaleTimeString()}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default LiveStatsBackend;
