import React, { useState, useEffect } from 'react';
import { Shield, Users, AlertTriangle, Activity } from 'lucide-react';

interface CounterStats {
  usersProtected: number;
  threatsBlocked: number;
  emailsAnalyzed: number;
  detectionRate: number;
}

const ProtectionCounter: React.FC = () => {
  const [stats, setStats] = useState<CounterStats>({
    usersProtected: 0,
    threatsBlocked: 0,
    emailsAnalyzed: 0,
    detectionRate: 0
  });

  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Simulate real-time counter updates
    const interval = setInterval(() => {
      setIsAnimating(true);
      setStats(prev => ({
        usersProtected: prev.usersProtected + Math.floor(Math.random() * 3) + 1,
        threatsBlocked: prev.threatsBlocked + Math.floor(Math.random() * 2),
        emailsAnalyzed: prev.emailsAnalyzed + Math.floor(Math.random() * 5) + 1,
        detectionRate: Math.min(99.9, prev.detectionRate + Math.random() * 0.1)
      }));
      
      setTimeout(() => setIsAnimating(false), 500);
    }, 3000);

    // Initialize with base values
    setStats({
      usersProtected: 9847, // Base for 10K+ counting animation
      threatsBlocked: 495291, // Base for 500K+ counting animation
      emailsAnalyzed: 28456, // Keep existing
      detectionRate: 97.8
    });

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number): string => {
    // Format numbers with proper K/M notation for display
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M+`;
    } else if (num >= 1000) {
      return `${Math.floor(num / 1000)}K+`;
    }
    return num.toLocaleString();
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Real-Time Protection Stats</h2>
          <p className="text-blue-100">Live cybersecurity metrics powered by CyberGenie AI</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Users Protected */}
          <div className={`bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center transition-all duration-500 ${isAnimating ? 'scale-105 bg-white/20' : ''}`}>
            <div className="flex justify-center mb-3">
              <Users className="w-8 h-8 text-green-300" />
            </div>
            <div className="text-2xl font-bold mb-1">
              {formatNumber(stats.usersProtected)}
            </div>
            <div className="text-sm text-blue-100">Users Protected</div>
            <div className="mt-2 text-xs text-green-300">+{Math.floor(Math.random() * 5) + 1} this minute</div>
          </div>

          {/* Threats Blocked */}
          <div className={`bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center transition-all duration-500 ${isAnimating ? 'scale-105 bg-white/20' : ''}`}>
            <div className="flex justify-center mb-3">
              <Shield className="w-8 h-8 text-red-300" />
            </div>
            <div className="text-2xl font-bold mb-1">
              {formatNumber(stats.threatsBlocked)}
            </div>
            <div className="text-sm text-blue-100">Threats Blocked</div>
            <div className="mt-2 text-xs text-red-300">+{Math.floor(Math.random() * 3)} this hour</div>
          </div>

          {/* Emails Analyzed */}
          <div className={`bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center transition-all duration-500 ${isAnimating ? 'scale-105 bg-white/20' : ''}`}>
            <div className="flex justify-center mb-3">
              <Activity className="w-8 h-8 text-yellow-300" />
            </div>
            <div className="text-2xl font-bold mb-1">
              {formatNumber(stats.emailsAnalyzed)}
            </div>
            <div className="text-sm text-blue-100">Emails Analyzed</div>
            <div className="mt-2 text-xs text-yellow-300">+{Math.floor(Math.random() * 8) + 2} this minute</div>
          </div>

          {/* Detection Rate */}
          <div className={`bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center transition-all duration-500 ${isAnimating ? 'scale-105 bg-white/20' : ''}`}>
            <div className="flex justify-center mb-3">
              <AlertTriangle className="w-8 h-8 text-purple-300" />
            </div>
            <div className="text-2xl font-bold mb-1">
              {stats.detectionRate.toFixed(1)}%
            </div>
            <div className="text-sm text-blue-100">Detection Rate</div>
            <div className="mt-2 text-xs text-purple-300">Industry Leading</div>
          </div>
        </div>

        {/* Live Status Indicator */}
        <div className="flex justify-center items-center mt-6 space-x-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-300">Live Protection Active</span>
        </div>
      </div>
    </div>
  );
};

export default ProtectionCounter;