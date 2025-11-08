import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Users, Globe, Award, Zap, Heart, Lightbulb, TrendingUp, Lock } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Users className="h-8 w-8 text-blue-600" />, value: '10K+', label: 'Users Protected' },
    { icon: <Shield className="h-8 w-8 text-green-600" />, value: '1M+', label: 'Threats Blocked' },
    { icon: <Globe className="h-8 w-8 text-purple-600" />, value: '150+', label: 'Countries' },
    { icon: <Award className="h-8 w-8 text-orange-600" />, value: '99.9%', label: 'Uptime' }
  ];

  const values = [
    {
      title: "Security First",
      icon: <Lock className="h-8 w-8 text-indigo-600" />,
      description: "We prioritize security in everything we do, from our products to our internal processes.",
      details: [
        "End-to-end encryption for all data",
        "Regular security audits and penetration testing",
        "Zero-trust architecture implementation",
        "Continuous monitoring and threat detection"
      ]
    },
    {
      title: "Innovation",
      icon: <Lightbulb className="h-8 w-8 text-yellow-600" />,
      description: "We constantly innovate to stay ahead of evolving cyber threats and protect our users.",
      details: [
        "AI-powered threat detection algorithms",
        "Machine learning for pattern recognition",
        "Real-time threat intelligence integration",
        "Cutting-edge research and development"
      ]
    },
    {
      title: "User-Centric",
      icon: <Heart className="h-8 w-8 text-red-600" />,
      description: "Our users are at the center of everything we do, driving our product decisions and priorities.",
      details: [
        "Intuitive and accessible user interfaces",
        "24/7 customer support and assistance",
        "Regular user feedback integration",
        "Community-driven feature development"
      ]
    },
    {
      title: "Excellence",
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      description: "We strive for excellence in our technology, service, and impact on global cybersecurity.",
      details: [
        "Industry-leading detection accuracy",
        "Best-in-class performance and reliability",
        "Continuous improvement and optimization",
        "Recognition from security industry leaders"
      ]
    }
  ];

  const milestones = [
    {
      year: "2020",
      title: "Company Founded",
      description: "CyberGenie was founded with a mission to democratize cybersecurity protection for everyone."
    },
    {
      year: "2021",
      title: "First Million Users",
      description: "Reached our first million protected users and launched our AI-powered threat detection."
    },
    {
      year: "2022",
      title: "Google Partnership",
      description: "Integrated with Google Safe Browsing API to enhance our threat detection capabilities."
    },
    {
      year: "2023",
      title: "Global Expansion",
      description: "Expanded to 150+ countries and launched multilingual support for global users."
    },
    {
      year: "2024",
      title: "AI Revolution",
      description: "Launched advanced AI chatbot and real-time threat intelligence platform."
    },
    {
      year: "2025",
      title: "Next Generation",
      description: "Introducing next-generation security features and expanding our protection ecosystem."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About CyberGenie
          </h1>
          <p className="text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We're on a mission to make the internet safer for everyone through advanced AI-powered cybersecurity solutions.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white text-center"
        >
          <Target className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
            To protect individuals and organizations from cyber threats through innovative, accessible, 
            and intelligent security solutions that adapt to the evolving digital landscape.
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Our Impact
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 text-center"
              >
                <div className="flex justify-center mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Our Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
              >
                <div className="flex items-center mb-4">
                  {value.icon}
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white ml-3">
                    {value.title}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {value.description}
                </p>
                <ul className="space-y-2">
                  {value.details.map((detail, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Company Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-16 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Our Journey
          </h2>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-start space-x-4"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                  {milestone.year}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {milestone.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Our Technology
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                AI & Machine Learning
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Advanced AI algorithms for real-time threat detection and pattern recognition.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Global Threat Intelligence
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Integration with Google Safe Browsing and other leading threat intelligence sources.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Real-time Protection
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Instant threat analysis and protection across web, email, and mobile platforms.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-center bg-gray-100 dark:bg-gray-800 rounded-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Join Our Mission?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Whether you're looking to protect yourself or join our team, we're here to help secure the digital world.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
              Start Protection
            </button>
            <button className="px-6 py-3 border border-indigo-600 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
              View Careers
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;