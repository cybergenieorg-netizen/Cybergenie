import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Shield, Users, Globe, Lock, AlertTriangle, CheckCircle } from 'lucide-react';

const Terms = () => {
  const sections = [
    {
      title: "Acceptance of Terms",
      icon: <FileText className="h-6 w-6 text-blue-600" />,
      content: [
        "By accessing and using CyberGenie's services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.",
        "These terms constitute a legally binding agreement between you and CyberGenie. If you do not agree to these terms, please do not use our services.",
        "We reserve the right to modify these terms at any time. Continued use of our services after changes constitutes acceptance of the new terms."
      ]
    },
    {
      title: "Service Description",
      icon: <Shield className="h-6 w-6 text-green-600" />,
      content: [
        "CyberGenie provides cybersecurity services including but not limited to phishing detection, URL scanning, email analysis, and security education.",
        "Our services utilize advanced AI and machine learning technologies, including integration with Google Safe Browsing API for enhanced protection.",
        "We offer both free and premium tiers of service, with varying levels of functionality and support.",
        "Service availability and features may vary by geographic location and are subject to change without notice."
      ]
    },
    {
      title: "User Responsibilities",
      icon: <Users className="h-6 w-6 text-purple-600" />,
      content: [
        "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.",
        "You agree to use our services only for lawful purposes and in accordance with these terms and applicable laws.",
        "You must not attempt to gain unauthorized access to our systems, other user accounts, or computer networks.",
        "You agree to report any security vulnerabilities or suspicious activities to our security team immediately."
      ]
    },
    {
      title: "Privacy and Data Protection",
      icon: <Lock className="h-6 w-6 text-indigo-600" />,
      content: [
        "Your privacy is important to us. Our Privacy Policy, which is incorporated into these terms, describes how we collect, use, and protect your information.",
        "We implement industry-standard security measures to protect your data, including encryption, access controls, and regular security audits.",
        "You retain ownership of your data, and we will not sell or share your personal information with third parties except as described in our Privacy Policy.",
        "You have the right to access, modify, or delete your personal data in accordance with applicable privacy laws."
      ]
    },
    {
      title: "Intellectual Property",
      icon: <Globe className="h-6 w-6 text-orange-600" />,
      content: [
        "All content, features, and functionality of our services are owned by CyberGenie and are protected by copyright, trademark, and other intellectual property laws.",
        "You are granted a limited, non-exclusive, non-transferable license to use our services for your personal or business purposes.",
        "You may not copy, modify, distribute, or create derivative works based on our services without explicit written permission.",
        "Any feedback or suggestions you provide may be used by CyberGenie without compensation or attribution."
      ]
    },
    {
      title: "Limitation of Liability",
      icon: <AlertTriangle className="h-6 w-6 text-red-600" />,
      content: [
        "Our services are provided 'as is' without warranties of any kind, either express or implied, including but not limited to merchantability and fitness for a particular purpose.",
        "While we strive to provide accurate threat detection, no security system is 100% effective. You acknowledge that cybersecurity involves inherent risks.",
        "CyberGenie shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services.",
        "Our total liability to you for any claims arising from these terms or your use of our services shall not exceed the amount you paid for our services in the 12 months preceding the claim."
      ]
    },
    {
      title: "Service Availability",
      icon: <CheckCircle className="h-6 w-6 text-teal-600" />,
      content: [
        "We strive to maintain high service availability but do not guarantee uninterrupted access to our services.",
        "Scheduled maintenance, updates, and unforeseen technical issues may temporarily affect service availability.",
        "We reserve the right to suspend or terminate services for users who violate these terms or engage in abusive behavior.",
        "Service level agreements (SLAs) for premium users are detailed in separate commercial agreements."
      ]
    },
    {
      title: "Termination",
      icon: <AlertTriangle className="h-6 w-6 text-yellow-600" />,
      content: [
        "You may terminate your account at any time by contacting our support team or using the account deletion feature.",
        "We may suspend or terminate your access to our services if you violate these terms or engage in harmful activities.",
        "Upon termination, your right to use our services will cease immediately, and we may delete your account data in accordance with our data retention policies.",
        "Provisions of these terms that by their nature should survive termination will remain in effect after termination."
      ]
    }
  ];

  const keyPoints = [
    {
      title: "Fair Use Policy",
      description: "Use our services responsibly and within reasonable limits",
      icon: <Users className="h-5 w-5 text-blue-600" />
    },
    {
      title: "Security First",
      description: "We prioritize the security and privacy of all users",
      icon: <Shield className="h-5 w-5 text-green-600" />
    },
    {
      title: "Continuous Improvement",
      description: "We regularly update our services and terms to better serve you",
      icon: <CheckCircle className="h-5 w-5 text-purple-600" />
    },
    {
      title: "Global Compliance",
      description: "Our terms comply with international privacy and security regulations",
      icon: <Globe className="h-5 w-5 text-orange-600" />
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
            Terms of Service
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Please read these terms carefully before using CyberGenie services.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            Last updated: March 27, 2025 | Effective Date: March 27, 2025
          </p>
        </motion.div>

        {/* Key Points Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            Key Points Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {keyPoints.map((point, index) => (
              <div key={index} className="flex items-start space-x-3">
                {point.icon}
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {point.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Terms Sections */}
        <div className="space-y-8">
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
              <div className="space-y-4">
                {section.content.map((paragraph, i) => (
                  <p key={i} className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white text-center"
        >
          <h2 className="text-2xl font-bold mb-4">
            Questions About These Terms?
          </h2>
          <p className="text-indigo-100 mb-6">
            If you have any questions about these Terms of Service, please contact our legal team.
          </p>
          <div className="space-y-2">
            <p>Email: legal@cybergenie.in</p>
            <p>Phone: +91 74996364616</p>
            <p>Address: 123 Security Street, Cyber City, India</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;