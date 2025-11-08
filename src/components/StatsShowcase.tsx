import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, AlertTriangle, Globe, TrendingUp } from 'lucide-react';

const StatsShowcase: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const useAnimatedCounter = (target: number, duration: number = 3000) => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
      if (!isVisible) return;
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

  const usersCount = useAnimatedCounter(10000, 2500);
  const threatsCount = useAnimatedCounter(1000000, 3500);
  const countriesCount = useAnimatedCounter(150, 2000);
  const satisfactionCount = useAnimatedCounter(99.9, 2800);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M+`;
    if (num >= 1000) return `${Math.floor(num / 1000)}K+`;
    return Math.floor(num).toString();
  };

  const stats = [
    { value: usersCount, label: 'Protected Users', icon: <Users className="h-8 w-8" />, color: 'from-blue-600 to-blue-800', glow: 'shadow-blue-500/30' },
    { value: threatsCount, label: 'Threats Detected', icon: <AlertTriangle className="h-8 w-8" />, color: 'from-red-600 to-red-800', glow: 'shadow-red-500/30' },
    { value: countriesCount, label: 'Countries', icon: <Globe className="h-8 w-8" />, color: 'from-green-600 to-green-800', glow: 'shadow-green-500/30' },
    { value: satisfactionCount, label: 'Satisfaction Rate', icon: <TrendingUp className="h-8 w-8" />, color: 'from-purple-600 to-purple-800', glow: 'shadow-purple-500/30', isPercentage: true }
  ];

  return (
    <div className="w-full py-20 px-4 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Global Impact at a Glance</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Real-time security metrics showing CyberGenie's commitment to worldwide protection</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6, type: 'spring', stiffness: 100 }}
              className={`relative bg-gradient-to-br ${stat.color} rounded-2xl p-8 shadow-2xl ${stat.glow} hover:shadow-3xl transition-all duration-300 group overflow-hidden`}
            >
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
              </div>

              <div className="relative z-10">
                <div className="rounded-xl p-3 w-fit mb-6 text-white group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>

                <div className="mb-6">
                  <div className="text-5xl md:text-6xl font-bold text-white font-mono mb-2">
                    {stat.isPercentage ? stat.value.toFixed(1) : formatNumber(stat.value)}
                    {stat.isPercentage ? '%' : ''}
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold text-white/90">{stat.label}</h3>
                </div>

                <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isVisible ? { width: '100%' } : {}}
                    transition={{ delay: index * 0.15 + 1, duration: 2, ease: 'easeOut' }}
                    className="bg-white/80 h-2 rounded-full"
                  />
                </div>

                <div className="mt-4 flex items-center text-white/70 text-sm">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  <span>In active protection</span>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={isVisible ? { opacity: 1 } : {}} transition={{ delay: 0.8, duration: 0.6 }} className="mt-12 bg-gradient-to-r from-blue-900/40 to-purple-900/40 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-400 mb-2">24/7</div>
              <p className="text-gray-300">Continuous Monitoring</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">&lt;50ms</div>
              <p className="text-gray-300">Response Time</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400 mb-2">AI</div>
              <p className="text-gray-300">Powered Detection</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StatsShowcase;
