import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Shield, AlertTriangle, Eye, Lock, CheckCircle, XCircle, Info } from 'lucide-react';

const EmailSecurity = () => {
  const securityLevels = [
    {
      title: "Basic Email Protection",
      icon: <Mail className="h-8 w-8 text-blue-600" />,
      color: "bg-blue-100 dark:bg-blue-900/20",
      practices: [
        {
          title: "Sender Verification",
          description: "Always verify the sender's identity before taking action",
          steps: [
            "Check the sender's email address carefully",
            "Look for domain misspellings or suspicious characters",
            "Verify unexpected emails through alternative channels",
            "Be wary of emails from external domains claiming to be internal"
          ],
          riskLevel: "High",
          implementation: "Immediate"
        },
        {
          title: "Link Safety",
          description: "Protect yourself from malicious links in emails",
          steps: [
            "Hover over links to see the actual destination",
            "Don't click shortened URLs from unknown sources",
            "Type URLs manually instead of clicking",
            "Use link scanning tools before clicking"
          ],
          riskLevel: "Critical",
          implementation: "Always"
        }
      ]
    },
    {
      title: "Advanced Email Security",
      icon: <Shield className="h-8 w-8 text-green-600" />,
      color: "bg-green-100 dark:bg-green-900/20",
      practices: [
        {
          title: "Email Authentication",
          description: "Implement technical email security measures",
          steps: [
            "Enable SPF (Sender Policy Framework)",
            "Configure DKIM (DomainKeys Identified Mail)",
            "Set up DMARC (Domain-based Message Authentication)",
            "Use email encryption for sensitive communications"
          ],
          riskLevel: "Medium",
          implementation: "IT Department"
        },
        {
          title: "Content Analysis",
          description: "Analyze email content for threats",
          steps: [
            "Check for grammar and spelling errors",
            "Look for urgent or threatening language",
            "Verify any claims made independently",
            "Be suspicious of unexpected attachments"
          ],
          riskLevel: "High",
          implementation: "User Training"
        }
      ]
    },
    {
      title: "Enterprise Email Security",
      icon: <Lock className="h-8 w-8 text-purple-600" />,
      color: "bg-purple-100 dark:bg-purple-900/20",
      practices: [
        {
          title: "Email Gateway Security",
          description: "Implement enterprise-grade email protection",
          steps: [
            "Deploy advanced threat protection gateways",
            "Use sandboxing for attachment analysis",
            "Implement real-time URL reputation checking",
            "Enable advanced anti-phishing filters"
          ],
          riskLevel: "Critical",
          implementation: "Enterprise"
        },
        {
          title: "User Behavior Analytics",
          description: "Monitor and analyze email usage patterns",
          steps: [
            "Track unusual email forwarding patterns",
            "Monitor for credential harvesting attempts",
            "Analyze email response patterns",
            "Implement zero-trust email policies"
          ],
          riskLevel: "Medium",
          implementation: "Advanced"
        }
      ]
    }
  ];

  const threatTypes = [
    {
      name: "Phishing Emails",
      description: "Fraudulent emails designed to steal credentials",
      indicators: ["Urgent language", "Generic greetings", "Suspicious links", "Fake branding"],
      severity: "High",
      color: "text-red-600"
    },
    {
      name: "Business Email Compromise",
      description: "Targeted attacks on business communications",
      indicators: ["CEO fraud", "Invoice scams", "Wire transfer requests", "Vendor impersonation"],
      severity: "Critical",
      color: "text-red-800"
    },
    {
      name: "Malware Attachments",
      description: "Emails containing malicious software",
      indicators: ["Unexpected attachments", "Executable files", "Macro-enabled documents", "Archive files"],
      severity: "High",
      color: "text-orange-600"
    },
    {
      name: "Social Engineering",
      description: "Psychological manipulation through email",
      indicators: ["Personal information requests", "Emotional appeals", "Authority impersonation", "Time pressure"],
      severity: "Medium",
      color: "text-yellow-600"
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
            Email Security Protection
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive email security strategies to protect against phishing, malware, and social engineering attacks.
          </p>
        </motion.div>

        {/* Threat Types Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
            Common Email Threats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {threatTypes.map((threat, index) => (
              <motion.div
                key={threat.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="border dark:border-gray-700 rounded-lg p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {threat.name}
                  </h3>
                  <span className={`px-2 py-1 rounded text-sm font-medium ${threat.color} bg-opacity-10`}>
                    {threat.severity}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {threat.description}
                </p>
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                    Key Indicators:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {threat.indicators.map((indicator, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full text-gray-700 dark:text-gray-300"
                      >
                        {indicator}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Security Levels */}
        <div className="space-y-12">
          {securityLevels.map((level, levelIndex) => (
            <motion.div
              key={level.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + levelIndex * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
            >
              <div className={`p-6 ${level.color}`}>
                <div className="flex items-center">
                  {level.icon}
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white ml-4">
                    {level.title}
                  </h2>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {level.practices.map((practice, practiceIndex) => (
                    <motion.div
                      key={practice.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: (levelIndex * 0.1) + (practiceIndex * 0.05) }}
                      className="border dark:border-gray-700 rounded-lg p-6"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {practice.title}
                        </h3>
                        <div className="flex space-x-2">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            practice.riskLevel === 'Critical' ? 'text-red-600 bg-red-100 dark:bg-red-900/20' :
                            practice.riskLevel === 'High' ? 'text-orange-600 bg-orange-100 dark:bg-orange-900/20' :
                            'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20'
                          }`}>
                            {practice.riskLevel}
                          </span>
                          <span className="px-2 py-1 rounded text-xs font-medium text-blue-600 bg-blue-100 dark:bg-blue-900/20">
                            {practice.implementation}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {practice.description}
                      </p>
                      <ul className="space-y-2">
                        {practice.steps.map((step, stepIndex) => (
                          <li key={stepIndex} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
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

        {/* Best Practices Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white text-center"
        >
          <Eye className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">
            Stay Vigilant with Email Security
          </h2>
          <p className="text-indigo-100 max-w-2xl mx-auto mb-6">
            Email security requires constant vigilance and layered protection. Combine technical solutions 
            with user awareness training for the most effective defense against email-based threats.
          </p>
          <div className="flex justify-center space-x-6">
            <div className="flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              <span>Multi-layered Protection</span>
            </div>
            <div className="flex items-center">
              <Eye className="h-5 w-5 mr-2" />
              <span>Continuous Monitoring</span>
            </div>
            <div className="flex items-center">
              <Info className="h-5 w-5 mr-2" />
              <span>User Education</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EmailSecurity;