import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Chrome, Siren as Firefox, Shield, CheckCircle, Star, Users, Globe, Zap, Lock, Eye, Settings } from 'lucide-react';

const BrowserExtension = () => {
  const [selectedBrowser, setSelectedBrowser] = useState('chrome');

  const browsers = [
    {
      id: 'chrome',
      name: 'Google Chrome',
      icon: <Chrome className="h-8 w-8" />,
      users: '2M+',
      rating: 4.8,
      downloadUrl: '#',
      supported: true
    },
    {
      id: 'firefox',
      name: 'Mozilla Firefox',
      icon: <Firefox className="h-8 w-8" />,
      users: '500K+',
      rating: 4.7,
      downloadUrl: '#',
      supported: true
    },
    {
      id: 'edge',
      name: 'Microsoft Edge',
      icon: <Globe className="h-8 w-8" />,
      users: '300K+',
      rating: 4.6,
      downloadUrl: '#',
      supported: true
    },
    {
      id: 'safari',
      name: 'Safari',
      icon: <Shield className="h-8 w-8" />,
      users: 'Coming Soon',
      rating: 0,
      downloadUrl: '#',
      supported: false
    }
  ];

  const features = [
    {
      icon: <Shield className="h-6 w-6 text-blue-600" />,
      title: 'Real-Time Protection',
      description: 'Automatically scans every website you visit for phishing and malware threats',
      details: [
        'Instant threat detection',
        'Machine learning algorithms',
        'Cloud-based threat intelligence',
        'Zero-day protection'
      ]
    },
    {
      icon: <Eye className="h-6 w-6 text-green-600" />,
      title: 'URL Analysis',
      description: 'Deep analysis of website URLs, domains, and SSL certificates',
      details: [
        'Domain reputation checking',
        'SSL certificate validation',
        'Suspicious pattern detection',
        'Typosquatting protection'
      ]
    },
    {
      icon: <Zap className="h-6 w-6 text-purple-600" />,
      title: 'Instant Alerts',
      description: 'Immediate warnings when dangerous content is detected',
      details: [
        'Pop-up warnings',
        'Visual indicators',
        'Detailed threat information',
        'Safe browsing recommendations'
      ]
    },
    {
      icon: <Lock className="h-6 w-6 text-red-600" />,
      title: 'Privacy Protection',
      description: 'Blocks tracking scripts and protects your personal information',
      details: [
        'Tracker blocking',
        'Cookie protection',
        'Fingerprinting prevention',
        'Data leak protection'
      ]
    },
    {
      icon: <Settings className="h-6 w-6 text-orange-600" />,
      title: 'Customizable Settings',
      description: 'Adjust protection levels and configure alerts to your preferences',
      details: [
        'Sensitivity levels',
        'Whitelist management',
        'Alert preferences',
        'Performance optimization'
      ]
    },
    {
      icon: <Users className="h-6 w-6 text-indigo-600" />,
      title: 'Community Reports',
      description: 'Benefit from crowd-sourced threat intelligence and user reports',
      details: [
        'User-reported threats',
        'Community verification',
        'Collaborative protection',
        'Threat sharing network'
      ]
    }
  ];

  const screenshots = [
    {
      title: 'Threat Detection Alert',
      description: 'Clear warning when a malicious site is detected',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Security Dashboard',
      description: 'Overview of your browsing security and statistics',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Settings Panel',
      description: 'Customize your protection preferences',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'IT Manager',
      company: 'TechCorp',
      rating: 5,
      comment: 'This extension has saved our company from multiple phishing attempts. The real-time protection is outstanding.'
    },
    {
      name: 'Michael Chen',
      role: 'Security Analyst',
      company: 'CyberSafe Inc.',
      rating: 5,
      comment: 'The most comprehensive browser security extension I\'ve used. Highly recommended for both personal and business use.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Small Business Owner',
      company: 'Local Services',
      rating: 4,
      comment: 'Easy to install and use. Gives me peace of mind when browsing the web for business research.'
    }
  ];

  const installationSteps = [
    {
      step: 1,
      title: 'Visit Extension Store',
      description: 'Go to your browser\'s extension store and search for "PhishGuard"'
    },
    {
      step: 2,
      title: 'Install Extension',
      description: 'Click "Add to Browser" and confirm the installation'
    },
    {
      step: 3,
      title: 'Configure Settings',
      description: 'Set your protection preferences and enable real-time scanning'
    },
    {
      step: 4,
      title: 'Start Browsing Safely',
      description: 'The extension will automatically protect you as you browse'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            PhishGuard Browser Extension
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Protect yourself from phishing and malware with our advanced browser extension. 
            Real-time protection for safer browsing.
          </p>
        </motion.div>

        {/* Browser Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Choose Your Browser
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {browsers.map((browser) => (
              <motion.div
                key={browser.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedBrowser(browser.id)}
                className={`p-6 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedBrowser === browser.id
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                } ${!browser.supported ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div className="text-center">
                  <div className="flex justify-center mb-3">
                    {browser.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {browser.name}
                  </h3>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center justify-center mb-1">
                      <Users className="h-4 w-4 mr-1" />
                      {browser.users}
                    </div>
                    {browser.supported && (
                      <div className="flex items-center justify-center">
                        <Star className="h-4 w-4 mr-1 text-yellow-500" />
                        {browser.rating}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`inline-flex items-center px-8 py-4 rounded-lg text-lg font-semibold transition-colors ${
                browsers.find(b => b.id === selectedBrowser)?.supported
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                  : 'bg-gray-400 text-gray-200 cursor-not-allowed'
              }`}
              disabled={!browsers.find(b => b.id === selectedBrowser)?.supported}
            >
              <Download className="h-6 w-6 mr-2" />
              {browsers.find(b => b.id === selectedBrowser)?.supported 
                ? `Install for ${browsers.find(b => b.id === selectedBrowser)?.name}`
                : 'Coming Soon'
              }
            </motion.button>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Powerful Protection Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              >
                <div className="flex items-center mb-4">
                  {feature.icon}
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white ml-3">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Screenshots */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            See It In Action
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {screenshots.map((screenshot, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
              >
                <img
                  src={screenshot.image}
                  alt={screenshot.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {screenshot.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {screenshot.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Installation Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Easy Installation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {installationSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            What Users Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 italic">
                  "{testimonial.comment}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white text-center"
        >
          <Shield className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">
            Start Browsing Safely Today
          </h2>
          <p className="text-indigo-100 max-w-2xl mx-auto mb-6">
            Join millions of users who trust PhishGuard to protect their online activities. 
            Install our browser extension and experience the peace of mind that comes with advanced protection.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-8 py-4 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            <Download className="h-6 w-6 mr-2" />
            Download Now - It's Free
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default BrowserExtension;