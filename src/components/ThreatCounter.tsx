import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Users, Activity, Globe, Zap, Eye, Lock } from 'lucide-react';

interface CounterStats {
  threatsDetected: number;
  usersProtected: number;
  activeThreats: number;
  blockedAttacks: number;
  realTimeScans: number;
  globalCoverage: number;
}

const ThreatCounter: React.FC = () => {
  const [stats, setStats] = useState<CounterStats>({
    threatsDetected: 0,
    usersProtected: 0,
    activeThreats: 0,
    blockedAttacks: 0,
    realTimeScans: 0,
    globalCoverage: 0
  });

  const [isAnimating, setIsAnimating] = useState(false);

  // Target values for the counters
  const targetStats = {
    threatsDetected: 847892, // Reduced to avoid duplication
    usersProtected: 3247, // Reduced to avoid duplication with main counter
    activeThreats: 12456, // 10K+ active threats
    blockedAttacks: 89234, // Blocked attacks today
    realTimeScans: 3456, // Real-time scans per minute
    globalCoverage: 156 // Countries covered
  };

  // Animated counter hook
  const useAnimatedCounter = (target: number, duration: number = 2000) => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
      let startTime: number;
      let animationFrame: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCurrent(Math.floor(target * easeOutQuart));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }, [target, duration]);

    return current;
  };

  // Individual counter animations
  const threatsCount = useAnimatedCounter(targetStats.threatsDetected, 3000);
  const usersCount = useAnimatedCounter(targetStats.usersProtected, 2500);
  const activeThreatsCount = useAnimatedCounter(targetStats.activeThreats, 2000);
  const blockedCount = useAnimatedCounter(targetStats.blockedAttacks, 2800);
  const scansCount = useAnimatedCounter(targetStats.realTimeScans, 1500);
  const coverageCount = useAnimatedCounter(targetStats.globalCoverage, 2200);

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      
      // Simulate real-time increments
      setStats(prev => ({
        threatsDetected: prev.threatsDetected + Math.floor(Math.random() * 5) + 1,
        usersProtected: prev.usersProtected + Math.floor(Math.random() * 2),
        activeThreats: prev.activeThreats + Math.floor(Math.random() * 10) - 5, // Can go up or down
        blockedAttacks: prev.blockedAttacks + Math.floor(Math.random() * 3) + 1,
        realTimeScans: prev.realTimeScans + Math.floor(Math.random() * 8) + 2,
        globalCoverage: Math.min(195, prev.globalCoverage + Math.floor(Math.random() * 1))
      }));

      setTimeout(() => setIsAnimating(false), 500);
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M+`;
    } else if (num >= 1000) {
      return `${Math.floor(num / 1000)}K+`;
    }
    return num.toLocaleString();
  };

  const counterCards = [
    {
      title: 'Threats Detected',
      value: threatsCount,
      target: targetStats.threatsDetected,
      icon: <AlertTriangle className="h-8 w-8 text-red-400" />,
      color: 'from-red-600 to-red-800',
      glowColor: 'shadow-red-500/30',
      description: 'Total threats identified and neutralized',
      realTimeValue: stats.threatsDetected,
      increment: '+' + Math.floor(Math.random() * 50) + ' today'
    },
    {
      title: 'Users Protected',
      value: usersCount,
      target: targetStats.usersProtected,
      icon: <Users className="h-8 w-8 text-green-400" />,
      color: 'from-green-600 to-green-800',
      glowColor: 'shadow-green-500/30',
      description: 'Active users under our protection',
      realTimeValue: stats.usersProtected,
      increment: '+' + Math.floor(Math.random() * 10) + ' this hour'
    },
    {
      title: 'Active Threats',
      value: activeThreatsCount,
      target: targetStats.activeThreats,
      icon: <Activity className="h-8 w-8 text-orange-400" />,
      color: 'from-orange-600 to-orange-800',
      glowColor: 'shadow-orange-500/30',
      description: 'Currently monitored threat sources',
      realTimeValue: stats.activeThreats,
      increment: 'Live monitoring'
    },
    {
      title: 'Attacks Blocked',
      value: blockedCount,
      target: targetStats.blockedAttacks,
      icon: <Shield className="h-8 w-8 text-blue-400" />,
      color: 'from-blue-600 to-blue-800',
      glowColor: 'shadow-blue-500/30',
      description: 'Malicious attempts prevented today',
      realTimeValue: stats.blockedAttacks,
      increment: '+' + Math.floor(Math.random() * 20) + ' this minute'
    },
    {
      title: 'Real-time Scans',
      value: scansCount,
      target: targetStats.realTimeScans,
      icon: <Eye className="h-8 w-8 text-purple-400" />,
      color: 'from-purple-600 to-purple-800',
      glowColor: 'shadow-purple-500/30',
      description: 'URLs scanned per minute',
      realTimeValue: stats.realTimeScans,
      increment: 'Per minute rate'
    },
    {
      title: 'Global Coverage',
      value: coverageCount,
      target: targetStats.globalCoverage,
      icon: <Globe className="h-8 w-8 text-cyan-400" />,
      color: 'from-cyan-600 to-cyan-800',
      glowColor: 'shadow-cyan-500/30',
      description: 'Countries with active protection',
      realTimeValue: stats.globalCoverage,
      increment: 'Worldwide reach'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <h1 className="text-5xl font-bold text-white ml-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              CyberGenie
            </h1>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Real-Time Cybersecurity Dashboard
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Advanced AI-powered protection monitoring threats globally in real-time
          </p>
          
          {/* Live Status Indicator */}
          <div className="flex items-center justify-center mt-6 space-x-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400 font-medium">LIVE PROTECTION ACTIVE</span>
            <Zap className="h-4 w-4 text-yellow-400 animate-bounce" />
          </div>
        </motion.div>

        {/* Main Counter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {counterCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                delay: index * 0.2,
                duration: 0.6,
                type: "spring",
                stiffness: 100
              }}
              className={`relative bg-gradient-to-br ${card.color} rounded-2xl p-8 shadow-2xl ${card.glowColor} hover:shadow-3xl transition-all duration-300 group overflow-hidden`}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    {card.icon}
                  </div>
                  <div className={`w-3 h-3 rounded-full animate-pulse ${
                    isAnimating ? 'bg-yellow-400' : 'bg-green-400'
                  }`}></div>
                </div>

                <div className="mb-4">
                  <div className="text-4xl font-bold text-white mb-2 font-mono">
                    {formatNumber(card.value + card.realTimeValue)}
                  </div>
                  <h3 className="text-xl font-semibold text-white/90 mb-2">
                    {card.title}
                  </h3>
                  <p className="text-white/70 text-sm">
                    {card.description}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-xs">
                    {card.increment}
                  </span>
                  <div className="flex items-center text-white/80">
                    <Activity className="h-4 w-4 mr-1" />
                    <span className="text-xs">Live</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4 w-full bg-white/20 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (card.value / card.target) * 100)}%` }}
                    transition={{ duration: 2, delay: index * 0.2 }}
                    className="bg-white/80 h-2 rounded-full"
                  />
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>

        {/* Real-time Activity Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-16 bg-black/40 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <Activity className="h-6 w-6 text-green-400 mr-3" />
              <h3 className="text-2xl font-bold text-white">Live Threat Activity</h3>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">REAL-TIME</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-red-600/20 to-red-800/20 rounded-xl p-6 border border-red-500/30">
              <div className="flex items-center justify-between mb-4">
                <AlertTriangle className="h-8 w-8 text-red-400" />
                <span className="text-red-400 text-sm font-medium">CRITICAL</span>
              </div>
              <div className="text-3xl font-bold text-white mb-2">
                {(activeThreatsCount + stats.activeThreats).toLocaleString()}
              </div>
              <p className="text-red-300 text-sm">Active Threats Monitored</p>
            </div>

            <div className="bg-gradient-to-br from-green-600/20 to-green-800/20 rounded-xl p-6 border border-green-500/30">
              <div className="flex items-center justify-between mb-4">
                <Shield className="h-8 w-8 text-green-400" />
                <span className="text-green-400 text-sm font-medium">PROTECTED</span>
              </div>
              <div className="text-3xl font-bold text-white mb-2">
                {formatNumber(usersCount + stats.usersProtected)}
              </div>
              <p className="text-green-300 text-sm">Users Under Protection</p>
            </div>

            <div className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 rounded-xl p-6 border border-blue-500/30">
              <div className="flex items-center justify-between mb-4">
                <Eye className="h-8 w-8 text-blue-400" />
                <span className="text-blue-400 text-sm font-medium">SCANNING</span>
              </div>
              <div className="text-3xl font-bold text-white mb-2">
                {(scansCount + stats.realTimeScans).toLocaleString()}
              </div>
              <p className="text-blue-300 text-sm">Scans Per Minute</p>
            </div>

            <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 rounded-xl p-6 border border-purple-500/30">
              <div className="flex items-center justify-between mb-4">
                <Lock className="h-8 w-8 text-purple-400" />
                <span className="text-purple-400 text-sm font-medium">BLOCKED</span>
              </div>
              <div className="text-3xl font-bold text-white mb-2">
                {(blockedCount + stats.blockedAttacks).toLocaleString()}
              </div>
              <p className="text-purple-300 text-sm">Attacks Prevented Today</p>
            </div>
          </div>
        </motion.div>

        {/* Global Protection Map Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="mt-16 bg-black/40 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
        >
          <div className="text-center mb-8">
            <Globe className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Global Protection Network</h3>
            <p className="text-gray-300">Real-time threat monitoring across {coverageCount + stats.globalCoverage} countries</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-gradient-to-br from-cyan-600/20 to-cyan-800/20 rounded-xl p-4 border border-cyan-500/30">
              <div className="text-2xl font-bold text-cyan-400 mb-1">24/7</div>
              <div className="text-cyan-300 text-sm">Monitoring</div>
            </div>
            <div className="bg-gradient-to-br from-indigo-600/20 to-indigo-800/20 rounded-xl p-4 border border-indigo-500/30">
              <div className="text-2xl font-bold text-indigo-400 mb-1">99.9%</div>
              <div className="text-indigo-300 text-sm">Uptime</div>
            </div>
            <div className="bg-gradient-to-br from-pink-600/20 to-pink-800/20 rounded-xl p-4 border border-pink-500/30">
              <div className="text-2xl font-bold text-pink-400 mb-1">&lt;50ms</div>
              <div className="text-pink-300 text-sm">Response Time</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-600/20 to-yellow-800/20 rounded-xl p-4 border border-yellow-500/30">
              <div className="text-2xl font-bold text-yellow-400 mb-1">AI</div>
              <div className="text-yellow-300 text-sm">Powered</div>
            </div>
          </div>
        </motion.div>

        {/* Live Status Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-8 flex items-center justify-center space-x-8 text-sm"
        >
          <div className="flex items-center text-green-400">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
            <span>System Status: OPERATIONAL</span>
          </div>
          <div className="flex items-center text-blue-400">
            <Activity className="h-4 w-4 mr-2" />
            <span>AI Engine: ACTIVE</span>
          </div>
          <div className="flex items-center text-purple-400">
            <Zap className="h-4 w-4 mr-2" />
            <span>Threat Intel: UPDATED</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ThreatCounter;