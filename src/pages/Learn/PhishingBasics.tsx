import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Mail, Link, Eye, Shield, Brain, Target, Users } from 'lucide-react';

const PhishingBasics = () => {
  const sections = [
    {
      title: "What is Phishing?",
      icon: <AlertTriangle className="h-6 w-6 text-red-600" />,
      content: [
        "Phishing is a cybercrime where attackers impersonate legitimate organizations to steal sensitive information such as usernames, passwords, credit card details, and other personal data.",
        "The term 'phishing' is a play on 'fishing' - attackers cast a wide net hoping to catch unsuspecting victims.",
        "Phishing attacks have evolved significantly since the first recorded attack in the 1990s, becoming more sophisticated and targeted."
      ]
    },
    {
      title: "How Phishing Works",
      icon: <Brain className="h-6 w-6 text-purple-600" />,
      content: [
        "Attackers create fake websites, emails, or messages that appear to come from trusted sources like banks, social media platforms, or government agencies.",
        "These communications typically create a sense of urgency, fear, or excitement to prompt immediate action.",
        "Victims are directed to fraudulent websites where they unknowingly enter their credentials or download malicious software.",
        "The stolen information is then used for identity theft, financial fraud, or sold on the dark web."
      ]
    },
    {
      title: "Psychology Behind Phishing",
      icon: <Brain className="h-6 w-6 text-blue-600" />,
      content: [
        "Phishing exploits human psychology and cognitive biases rather than technical vulnerabilities.",
        "Attackers use social engineering techniques like authority (impersonating trusted entities), urgency (time-sensitive requests), and fear (account suspension threats).",
        "They also exploit trust, curiosity, and the desire to help others or claim rewards.",
        "Understanding these psychological triggers is key to recognizing and avoiding phishing attempts."
      ]
    },
    {
      title: "Common Phishing Scenarios",
      icon: <Target className="h-6 w-6 text-orange-600" />,
      content: [
        "Banking alerts claiming suspicious activity on your account",
        "Social media notifications about friend requests or messages",
        "Package delivery notifications from shipping companies",
        "Tax refund notifications from government agencies",
        "Job offers or lottery winnings requiring personal information",
        "IT support requests asking for password verification"
      ]
    }
  ];

  const statistics = [
    { value: "3.4 billion", label: "Phishing emails sent daily" },
    { value: "1 in 99", label: "Emails are phishing attempts" },
    { value: "30%", label: "Of phishing emails are opened" },
    { value: "12%", label: "Of users click malicious links" }
  ];

  const redFlags = [
    {
      icon: <Mail className="h-5 w-5 text-red-500" />,
      title: "Suspicious Sender",
      description: "Email addresses that don't match the claimed organization or contain misspellings"
    },
    {
      icon: <Link className="h-5 w-5 text-red-500" />,
      title: "Malicious Links",
      description: "URLs that don't match the legitimate website or use URL shorteners"
    },
    {
      icon: <Eye className="h-5 w-5 text-red-500" />,
      title: "Poor Quality",
      description: "Grammar errors, low-quality images, or unprofessional formatting"
    },
    {
      icon: <AlertTriangle className="h-5 w-5 text-red-500" />,
      title: "Urgent Language",
      description: "Threats of account closure, immediate action required, or limited time offers"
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
            Understanding Phishing: The Basics
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Learn how phishing attacks work, why they're effective, and how to protect yourself from these common cyber threats.
          </p>
        </motion.div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-indigo-600 rounded-lg p-8 mb-12"
        >
          <h2 className="text-2xl font-bold text-white text-center mb-8">
            Phishing by the Numbers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {statistics.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-indigo-100 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Main Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
            >
              <div className="flex items-center mb-4">
                {section.icon}
                <h2 className="text-xl font-bold text-gray-900 dark:text-white ml-3">
                  {section.title}
                </h2>
              </div>
              <div className="space-y-3">
                {section.content.map((paragraph, i) => (
                  <p key={i} className="text-gray-600 dark:text-gray-300">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Red Flags Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <div className="flex items-center mb-6">
            <Shield className="h-6 w-6 text-red-600" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white ml-3">
              Red Flags to Watch For
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {redFlags.map((flag, index) => (
              <div key={index} className="flex items-start space-x-3">
                {flag.icon}
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {flag.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {flag.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PhishingBasics;