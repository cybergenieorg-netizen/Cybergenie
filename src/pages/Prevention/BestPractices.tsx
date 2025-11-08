import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Users, Globe, Smartphone, Mail, Key } from 'lucide-react';

const BestPractices = () => {
  const practiceCategories = [
    {
      title: "Email Security",
      icon: <Mail className="h-8 w-8 text-blue-600" />,
      color: "bg-blue-100 dark:bg-blue-900/20",
      practices: [
        {
          title: "Verify Sender Identity",
          description: "Always verify the sender's identity before responding to emails requesting sensitive information",
          steps: [
            "Check the sender's email address carefully",
            "Look for domain misspellings or suspicious characters",
            "Contact the sender through a different communication channel",
            "Be wary of emails from external domains claiming to be internal"
          ]
        },
        {
          title: "Analyze Email Content",
          description: "Examine email content for signs of phishing attempts",
          steps: [
            "Look for grammar and spelling errors",
            "Check for urgent or threatening language",
            "Verify any claims made in the email independently",
            "Be suspicious of unexpected attachments or links"
          ]
        },
        {
          title: "Link and Attachment Safety",
          description: "Handle links and attachments with caution",
          steps: [
            "Hover over links to see the actual destination",
            "Don't click shortened URLs from unknown sources",
            "Scan attachments with antivirus software",
            "Open attachments in a sandboxed environment when possible"
          ]
        }
      ]
    },
    {
      title: "Password Security",
      icon: <Key className="h-8 w-8 text-green-600" />,
      color: "bg-green-100 dark:bg-green-900/20",
      practices: [
        {
          title: "Strong Password Creation",
          description: "Create passwords that are both secure and memorable",
          steps: [
            "Use at least 12 characters with mixed case, numbers, and symbols",
            "Create unique passwords for each account",
            "Use passphrases with random words",
            "Avoid personal information in passwords"
          ]
        },
        {
          title: "Password Management",
          description: "Properly manage and store your passwords",
          steps: [
            "Use a reputable password manager",
            "Enable two-factor authentication where available",
            "Regularly update passwords for sensitive accounts",
            "Never share passwords or write them down insecurely"
          ]
        },
        {
          title: "Account Recovery",
          description: "Secure your account recovery options",
          steps: [
            "Use secure recovery email addresses",
            "Set up multiple recovery methods",
            "Keep recovery information up to date",
            "Use security questions with non-obvious answers"
          ]
        }
      ]
    },
    {
      title: "Web Browsing Safety",
      icon: <Globe className="h-8 w-8 text-purple-600" />,
      color: "bg-purple-100 dark:bg-purple-900/20",
      practices: [
        {
          title: "Secure Connections",
          description: "Ensure your web connections are secure and encrypted",
          steps: [
            "Always look for HTTPS in the URL",
            "Check for valid SSL certificates",
            "Avoid public Wi-Fi for sensitive activities",
            "Use a VPN when on untrusted networks"
          ]
        },
        {
          title: "Website Verification",
          description: "Verify the authenticity of websites before entering information",
          steps: [
            "Check the URL spelling carefully",
            "Look for official security badges and certificates",
            "Verify contact information and company details",
            "Read reviews and check the website's reputation"
          ]
        },
        {
          title: "Browser Security",
          description: "Keep your browser secure and up to date",
          steps: [
            "Enable automatic browser updates",
            "Use reputable security extensions",
            "Clear browsing data regularly",
            "Disable unnecessary plugins and extensions"
          ]
        }
      ]
    },
    {
      title: "Mobile Device Security",
      icon: <Smartphone className="h-8 w-8 text-orange-600" />,
      color: "bg-orange-100 dark:bg-orange-900/20",
      practices: [
        {
          title: "App Security",
          description: "Secure your mobile applications and downloads",
          steps: [
            "Only download apps from official app stores",
            "Read app permissions carefully before installing",
            "Keep apps updated to the latest versions",
            "Remove unused apps regularly"
          ]
        },
        {
          title: "Device Protection",
          description: "Protect your mobile device from unauthorized access",
          steps: [
            "Use strong screen locks (PIN, password, biometric)",
            "Enable remote wipe capabilities",
            "Install mobile security software",
            "Be cautious with public charging stations"
          ]
        },
        {
          title: "Communication Security",
          description: "Secure your mobile communications",
          steps: [
            "Be wary of suspicious text messages and calls",
            "Don't click links in unexpected SMS messages",
            "Verify caller identity for sensitive requests",
            "Use encrypted messaging apps for sensitive communications"
          ]
        }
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
            Cybersecurity Best Practices
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive guidelines to protect yourself and your organization from cyber threats through proven security practices.
          </p>
        </motion.div>

        <div className="space-y-12">
          {practiceCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
            >
              <div className={`p-6 ${category.color}`}>
                <div className="flex items-center">
                  {category.icon}
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white ml-4">
                    {category.title}
                  </h2>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {category.practices.map((practice, practiceIndex) => (
                    <motion.div
                      key={practice.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: (categoryIndex * 0.1) + (practiceIndex * 0.05) }}
                      className="border dark:border-gray-700 rounded-lg p-6"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        {practice.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {practice.description}
                      </p>
                      <ul className="space-y-2">
                        {practice.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                            <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                            {step}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white text-center"
        >
          <Shield className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">
            Security is a Continuous Process
          </h2>
          <p className="text-indigo-100 max-w-2xl mx-auto mb-6">
            Implementing these best practices is just the beginning. Stay informed about new threats, 
            regularly update your security measures, and maintain a security-conscious mindset in all your digital activities.
          </p>
          <div className="flex justify-center space-x-4">
            <div className="flex items-center">
              <Eye className="h-5 w-5 mr-2" />
              <span>Stay Vigilant</span>
            </div>
            <div className="flex items-center">
              <Users className="h-5 w-5 mr-2" />
              <span>Share Knowledge</span>
            </div>
            <div className="flex items-center">
              <Lock className="h-5 w-5 mr-2" />
              <span>Stay Secure</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BestPractices;