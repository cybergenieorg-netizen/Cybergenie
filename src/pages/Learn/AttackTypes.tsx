import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Globe, Users, Target, Zap, Shield, AlertTriangle } from 'lucide-react';

const AttackTypes = () => {
  const attackTypes = [
    {
      title: "Email Phishing",
      icon: <Mail className="h-8 w-8 text-blue-600" />,
      description: "The most common form of phishing using fraudulent emails",
      characteristics: [
        "Mass distribution to thousands of recipients",
        "Generic greetings like 'Dear Customer'",
        "Fake sender addresses mimicking legitimate companies",
        "Malicious attachments or links to fake websites"
      ],
      examples: [
        "Fake bank security alerts",
        "Fraudulent PayPal notifications",
        "Fake shipping confirmations",
        "Bogus tax refund emails"
      ],
      prevention: [
        "Verify sender email addresses carefully",
        "Don't click links in suspicious emails",
        "Check URLs before entering credentials",
        "Use email filters and security software"
      ]
    },
    {
      title: "Spear Phishing",
      icon: <Target className="h-8 w-8 text-red-600" />,
      description: "Highly targeted attacks aimed at specific individuals or organizations",
      characteristics: [
        "Personalized content using victim's information",
        "Research-based approach targeting specific roles",
        "Higher success rate due to personalization",
        "Often targets executives or key personnel"
      ],
      examples: [
        "CEO fraud targeting finance departments",
        "Fake vendor invoices to accounting",
        "Personalized LinkedIn connection requests",
        "Targeted job offer scams"
      ],
      prevention: [
        "Verify requests through alternative channels",
        "Implement multi-person approval processes",
        "Train employees on social engineering",
        "Use advanced email security solutions"
      ]
    },
    {
      title: "Whaling",
      icon: <Users className="h-8 w-8 text-purple-600" />,
      description: "Sophisticated attacks targeting high-profile executives and decision-makers",
      characteristics: [
        "Extensive research on target's background",
        "Professional-looking communications",
        "High-value targets like CEOs and CFOs",
        "Often involves business email compromise"
      ],
      examples: [
        "Fake legal subpoenas to executives",
        "Fraudulent merger and acquisition documents",
        "Fake board meeting invitations",
        "Bogus regulatory compliance requests"
      ],
      prevention: [
        "Executive security awareness training",
        "Strict verification procedures for sensitive requests",
        "Advanced threat protection for executive accounts",
        "Regular security briefings for leadership"
      ]
    },
    {
      title: "Vishing (Voice Phishing)",
      icon: <Phone className="h-8 w-8 text-green-600" />,
      description: "Phone-based attacks using voice calls to extract sensitive information",
      characteristics: [
        "Caller ID spoofing to appear legitimate",
        "Urgent scenarios requiring immediate action",
        "Social engineering over the phone",
        "Often combined with other attack methods"
      ],
      examples: [
        "Fake bank security calls",
        "IRS scam calls demanding payment",
        "Tech support scams",
        "Fake charity solicitations"
      ],
      prevention: [
        "Never give personal information over unsolicited calls",
        "Verify caller identity independently",
        "Hang up and call back using official numbers",
        "Be suspicious of urgent payment requests"
      ]
    },
    {
      title: "Smishing (SMS Phishing)",
      icon: <Zap className="h-8 w-8 text-yellow-600" />,
      description: "Text message-based phishing attacks targeting mobile device users",
      characteristics: [
        "Short, urgent messages with links",
        "Spoofed sender numbers",
        "Mobile-optimized fake websites",
        "Exploits trust in SMS communications"
      ],
      examples: [
        "Fake package delivery notifications",
        "Bank account security alerts",
        "Contest winner notifications",
        "COVID-19 contact tracing scams"
      ],
      prevention: [
        "Don't click links in unexpected text messages",
        "Verify messages through official channels",
        "Use SMS filtering and security apps",
        "Be cautious of urgent requests via text"
      ]
    },
    {
      title: "Clone Phishing",
      icon: <Globe className="h-8 w-8 text-indigo-600" />,
      description: "Attacks using legitimate emails as templates with malicious modifications",
      characteristics: [
        "Nearly identical to legitimate emails",
        "Replaces legitimate links with malicious ones",
        "Uses previously received emails as templates",
        "Difficult to detect due to authenticity"
      ],
      examples: [
        "Cloned software update notifications",
        "Fake document sharing invitations",
        "Replicated newsletter subscriptions",
        "Copied meeting invitations with malicious links"
      ],
      prevention: [
        "Verify unexpected resends of emails",
        "Check URLs carefully before clicking",
        "Use email authentication protocols",
        "Implement advanced email security"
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
            Types of Phishing Attacks
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Understanding different phishing attack methods helps you recognize and defend against various threat vectors.
          </p>
        </motion.div>

        <div className="space-y-8">
          {attackTypes.map((attack, index) => (
            <motion.div
              key={attack.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center mb-6">
                  {attack.icon}
                  <div className="ml-4">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {attack.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300">
                      {attack.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <AlertTriangle className="h-5 w-5 text-orange-500 mr-2" />
                      Characteristics
                    </h3>
                    <ul className="space-y-2">
                      {attack.characteristics.map((char, i) => (
                        <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                          <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                          {char}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <Target className="h-5 w-5 text-red-500 mr-2" />
                      Common Examples
                    </h3>
                    <ul className="space-y-2">
                      {attack.examples.map((example, i) => (
                        <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                          <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <Shield className="h-5 w-5 text-green-500 mr-2" />
                      Prevention Tips
                    </h3>
                    <ul className="space-y-2">
                      {attack.prevention.map((tip, i) => (
                        <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-indigo-600 rounded-lg p-8 text-white text-center"
        >
          <Shield className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">
            Stay Vigilant Against All Attack Types
          </h2>
          <p className="text-indigo-100 max-w-2xl mx-auto">
            Phishing attacks continue to evolve and become more sophisticated. Regular training, 
            awareness, and the use of security tools are essential for protection against all types of phishing threats.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default AttackTypes;