import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Shield, Globe, Activity } from 'lucide-react';

const UserCounter: React.FC = () => {
  const [userCount, setUserCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const targetCount = 10247; // 10K+ users target

  // Animated counter hook
  const useAnimatedCounter = (target: number, duration: number = 3000) => {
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

  const animatedCount = useAnimatedCounter(targetCount, 3000);

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setUserCount(prev => prev + Math.floor(Math.random() * 3) + 1);
      setTimeout(() => setIsAnimating(false), 500);
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number): string => {
    const total = animatedCount + userCount;
    if (total >= 1000) {
      return `${Math.floor(total / 1000)}K+`;
    }
    return total.toLocaleString();
  };

  return (
    <div className="relative">
      {/* Main Counter Display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className={`bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-12 text-white text-center shadow-2xl transition-all duration-500 ${
          isAnimating ? 'scale-105 shadow-indigo-500/30' : ''
        }`}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm">
              <Users className="h-12 w-12 text-white" />
            </div>
          </div>

          <div className="mb-4">
            <div className="text-6xl font-bold text-white mb-2 font-mono">
              {formatNumber(0)}
            </div>
            <h2 className="text-2xl font-semibold text-white/90 mb-2">
              Protected Users Worldwide
            </h2>
            <p className="text-white/70">
              Real-time protection against cyber threats
            </p>
          </div>

          {/* Live Indicator */}
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className={`w-3 h-3 rounded-full ${isAnimating ? 'bg-yellow-400 animate-pulse' : 'bg-green-400 animate-pulse'}`}></div>
            <span className="text-white/80 text-sm font-medium">LIVE PROTECTION</span>
            <Activity className="h-4 w-4 text-green-400" />
          </div>

          {/* Additional Stats */}
          <div className="grid grid-cols-3 gap-6 mt-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">
                {Math.floor(Math.random() * 50) + 150}
              </div>
              <div className="text-white/70 text-sm">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">
                99.9%
              </div>
              <div className="text-white/70 text-sm">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">
                24/7
              </div>
              <div className="text-white/70 text-sm">Monitoring</div>
            </div>
          </div>

          {/* Real-time Update Indicator */}
          <div className="mt-6 text-center">
            <span className="text-white/60 text-xs">
              +{Math.floor(Math.random() * 5) + 1} new users this minute
            </span>
          </div>
        </div>
      </motion.div>

      {/* Supporting Elements */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white text-center"
        >
          <Shield className="h-8 w-8 mx-auto mb-3 text-green-400" />
          <h3 className="font-semibold mb-2">Real-time Protection</h3>
          <p className="text-white/70 text-sm">
            Advanced AI monitoring threats globally
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white text-center"
        >
          <Globe className="h-8 w-8 mx-auto mb-3 text-blue-400" />
          <h3 className="font-semibold mb-2">Global Coverage</h3>
          <p className="text-white/70 text-sm">
            Protecting users in 150+ countries
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white text-center"
        >
          <Activity className="h-8 w-8 mx-auto mb-3 text-purple-400" />
          <h3 className="font-semibold mb-2">Live Monitoring</h3>
          <p className="text-white/70 text-sm">
            Continuous threat detection and response
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default UserCounter;