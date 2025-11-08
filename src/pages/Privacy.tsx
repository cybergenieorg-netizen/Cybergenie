import React from 'react';
import { Shield, Lock, Eye, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const Privacy = () => {
  const sections = [
    {
      title: "Information Collection",
      icon: <Database className="h-6 w-6 text-indigo-600" />,
      content: [
        "Email addresses for account creation and communication",
        "Usage data to improve our services",
        "Scan history for threat analysis",
        "Technical information about your device and browser"
      ]
    },
    {
      title: "Data Usage",
      icon: <Eye className="h-6 w-6 text-indigo-600" />,
      content: [
        "Improving phishing detection algorithms",
        "Personalizing your experience",
        "Sending security alerts and notifications",
        "Analyzing trends and patterns"
      ]
    },
    {
      title: "Data Protection",
      icon: <Lock className="h-6 w-6 text-indigo-600" />,
      content: [
        "End-to-end encryption for sensitive data",
        "Regular security audits and updates",
        "Strict access controls and monitoring",
        "Compliance with data protection regulations"
      ]
    },
    {
      title: "Your Rights",
      icon: <Shield className="h-6 w-6 text-indigo-600" />,
      content: [
        "Access your personal data",
        "Request data deletion",
        "Opt-out of communications",
        "Report privacy concerns"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Your privacy is our top priority. Learn how we protect your data.
          </p>
        </motion.div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
          >
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Last updated: March 27, 2025
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              PhishGuard ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you use our phishing detection services.
            </p>
          </motion.div>

          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
            >
              <div className="flex items-center mb-4">
                {section.icon}
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white ml-3">
                  {section.title}
                </h2>
              </div>
              <ul className="space-y-3">
                {section.content.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start text-gray-600 dark:text-gray-300"
                  >
                    <div className="flex-shrink-0 w-1.5 h-1.5 mt-2 bg-indigo-600 rounded-full" />
                    <span className="ml-4">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Contact Us
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              If you have any questions about our Privacy Policy or how we handle your data, please contact us:
            </p>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>Email: cybergenie@gmail.com</li>
              <li>Phone: +91 74996364616</li>
              <li>Address: 123 Security Street, Cyber City, CS 12345</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;