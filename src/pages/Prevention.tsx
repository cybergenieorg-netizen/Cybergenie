import React from 'react';
import { Shield, AlertTriangle, Lock, Eye, Mail, BrainCircuit, Globe, Users, Key, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const Prevention = () => {
  const sections = [
    {
      title: "Email Security",
      icon: <Mail className="h-6 w-6 text-indigo-600" />,
      image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tips: [
        "Enable two-factor authentication",
        "Use strong, unique passwords",
        "Verify sender addresses carefully",
        "Don't click suspicious links",
        "Check for grammar and spelling errors",
        "Be wary of urgent requests",
        "Verify unexpected attachments",
        "Report suspicious emails"
      ]
    },
    {
      title: "Web Browsing Safety",
      icon: <Globe className="h-6 w-6 text-indigo-600" />,
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tips: [
        "Use HTTPS-enabled websites",
        "Check SSL certificates",
        "Keep browsers updated",
        "Enable security features",
        "Use ad-blockers",
        "Avoid public Wi-Fi",
        "Clear browsing data regularly",
        "Install security extensions"
      ]
    },
    {
      title: "Password Security",
      icon: <Key className="h-6 w-6 text-indigo-600" />,
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tips: [
        "Use password managers",
        "Create complex passwords",
        "Change passwords regularly",
        "Avoid password reuse",
        "Enable biometric authentication",
        "Use passphrase techniques",
        "Store passwords securely",
        "Monitor password breaches"
      ]
    },
    {
      title: "Social Engineering Defense",
      icon: <Users className="h-6 w-6 text-indigo-600" />,
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tips: [
        "Verify caller identity",
        "Question unusual requests",
        "Don't share sensitive info",
        "Be skeptical of freebies",
        "Check social media privacy",
        "Educate team members",
        "Follow security policies",
        "Report suspicious activity"
      ]
    },
    {
      title: "Data Protection",
      icon: <Database className="h-6 w-6 text-indigo-600" />,
      image: "https://images.unsplash.com/photo-1563986768494-4dee9b76b5d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tips: [
        "Encrypt sensitive data",
        "Use secure backup solutions",
        "Implement access controls",
        "Regular security audits",
        "Update security software",
        "Monitor data access",
        "Secure mobile devices",
        "Follow data regulations"
      ]
    },
    {
      title: "AI-Enhanced Security",
      icon: <BrainCircuit className="h-6 w-6 text-indigo-600" />,
      image: "https://images.unsplash.com/photo-1563986768867-8ea5c6c3a2b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      tips: [
        "Use AI threat detection",
        "Enable smart filtering",
        "Implement behavioral analysis",
        "Automate security responses",
        "Use predictive protection",
        "Monitor AI alerts",
        "Update AI models",
        "Combine AI with human oversight"
      ]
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
            Comprehensive Security Prevention Guide
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Protect yourself and your organization with our expert security recommendations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
            >
              <div className="relative h-48">
                <img
                  src={section.image}
                  alt={section.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center">
                  <div className="p-2 bg-white dark:bg-gray-800 rounded-lg">
                    {section.icon}
                  </div>
                  <h2 className="ml-3 text-xl font-bold text-white">
                    {section.title}
                  </h2>
                </div>
              </div>

              <div className="p-6">
                <ul className="space-y-3">
                  {section.tips.map((tip, tipIndex) => (
                    <li
                      key={tipIndex}
                      className="flex items-start text-gray-600 dark:text-gray-300"
                    >
                      <div className="flex-shrink-0 w-1.5 h-1.5 mt-2 bg-indigo-600 rounded-full" />
                      <span className="ml-4">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 bg-indigo-600 rounded-lg shadow-xl p-8 text-white"
        >
          <div className="flex items-center justify-center mb-6">
            <AlertTriangle className="h-12 w-12" />
          </div>
          <h2 className="text-2xl font-bold text-center mb-4">
            Stay Vigilant, Stay Secure
          </h2>
          <p className="text-center text-indigo-100 max-w-2xl mx-auto">
            Security is an ongoing process. Regularly review and update your security practices,
            stay informed about new threats, and always err on the side of caution when dealing
            with suspicious content or requests.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Prevention;