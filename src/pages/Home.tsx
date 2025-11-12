import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, History, Lock, ChevronRight, Globe, Users, Zap, Activity } from 'lucide-react';
import { isMobile } from 'react-device-detect';
import ThreeDScene from '../components/ThreeDScene';
import ThreatCounter from '../components/ThreatCounter';
import Mobile3DChatbot from '../components/Mobile3DChatbot';
import UniversalChatbot from '../components/UniversalChatbot';
import StatsShowcase from '../components/StatsShowcase';
import LiveStatsBackend from '../components/LiveStatsBackend';
import { useLiveStatsUpdate } from '../hooks/useLiveStatsUpdate';

const Home = () => {
  useLiveStatsUpdate();
  const features = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Real-time Protection",
      description: "Advanced AI-powered scanning detects phishing attempts instantly"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Global Threat Database",
      description: "Access to constantly updated database of known phishing threats"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Community-Driven",
      description: "Benefit from our growing community of security-conscious users"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Instant Analysis",
      description: "Get immediate results and detailed security recommendations"
    }
  ];

  const stats = [
    { value: "1M+", label: "Threats Detected" },
    { value: "10K+", label: "Protected Users" },
    { value: "99.9%", label: "Detection Rate" },
    { value: "24/7", label: "Active Protection" }
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-indigo-900 overflow-hidden transition-colors duration-300">
      <ThreeDScene />
      
      {/* Hero Section */}
      <div className="relative pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.h1
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Protect Your Digital Life
            </motion.h1>
            <motion.p
              className="mt-6 text-xl sm:text-2xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto transition-colors duration-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Advanced AI-powered protection against phishing attacks, keeping you and your data safe online.
            </motion.p>
            <motion.div 
              className="mt-8 flex justify-center space-x-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Link
                to="/dashboard"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                Start Scanning
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/learn/basics"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-gray-50"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
        {/* Live Stats from Backend */}
        <div className="relative py-8">
          <LiveStatsBackend />
        </div>

        {/* Cybersecurity Dashboard Preview */}
        <div className="relative py-16">
          <ThreatCounter />
        </div>


      {/* Stats Section */}
      <div className="relative bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm py-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * index, duration: 0.8 }}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white transition-colors duration-300">{stat.value}</div>
                <div className="mt-2 text-sm text-gray-600 dark:text-gray-300 transition-colors duration-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl transition-colors duration-300">
              Comprehensive Protection Features
            </h2>
            <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 transition-colors duration-300">
              Everything you need to stay safe from phishing attacks
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * index, duration: 0.8 }}
                className="relative bg-white/80 dark:bg-white/10 backdrop-blur-lg rounded-lg p-6 hover:bg-gray-50 dark:hover:bg-white/20 transition-colors border border-gray-200 dark:border-white/10"
              >
                <div className="text-indigo-600 dark:text-indigo-400 mb-4 transition-colors duration-300">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 transition-colors duration-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-indigo-600 rounded-2xl py-12 px-8 sm:px-12 lg:px-16"
          >
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-white transition-colors duration-300">
                Ready to protect yourself from phishing?
              </h2>
              <p className="mt-4 text-lg text-indigo-100 transition-colors duration-300">
                Join thousands of users who trust CyberGenie for their online security
              </p>
              <div className="mt-8">
                <Link
                  to="/login"
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-gray-50"
                >
                  Get Started Now
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Chatbot Integration */}
      <div className="fixed bottom-4 right-4 z-50">
        {isMobile ? <Mobile3DChatbot /> : <UniversalChatbot />}
      </div>
    </div>
  );
};

export default Home;