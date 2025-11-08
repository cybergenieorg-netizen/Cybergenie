import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Key, Shield, Eye, EyeOff, CheckCircle, XCircle, AlertTriangle, Lock } from 'lucide-react';

const PasswordSecurity = () => {
  const [testPassword, setTestPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const passwordCriteria = [
    { label: 'At least 12 characters', test: (pwd: string) => pwd.length >= 12 },
    { label: 'Contains uppercase letter', test: (pwd: string) => /[A-Z]/.test(pwd) },
    { label: 'Contains lowercase letter', test: (pwd: string) => /[a-z]/.test(pwd) },
    { label: 'Contains number', test: (pwd: string) => /\d/.test(pwd) },
    { label: 'Contains special character', test: (pwd: string) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd) },
    { label: 'No common patterns', test: (pwd: string) => !/123|abc|password|qwerty/i.test(pwd) },
  ];

  const calculateStrength = (password: string) => {
    const passedCriteria = passwordCriteria.filter(criteria => criteria.test(password)).length;
    if (passedCriteria <= 2) return { level: 'Weak', color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/20' };
    if (passedCriteria <= 4) return { level: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100 dark:bg-yellow-900/20' };
    return { level: 'Strong', color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/20' };
  };

  const strength = calculateStrength(testPassword);

  const securityStrategies = [
    {
      title: "Password Creation",
      icon: <Key className="h-8 w-8 text-blue-600" />,
      color: "bg-blue-100 dark:bg-blue-900/20",
      strategies: [
        {
          title: "Length Over Complexity",
          description: "Longer passwords are exponentially harder to crack",
          tips: [
            "Use at least 12 characters, preferably 16+",
            "Each additional character increases security exponentially",
            "Consider passphrases over complex passwords",
            "Avoid common substitutions (@ for a, 3 for e)"
          ],
          example: "correct-horse-battery-staple-2024!"
        },
        {
          title: "Passphrase Method",
          description: "Create memorable yet secure passwords using phrases",
          tips: [
            "Use 4-6 random words separated by symbols",
            "Add numbers and special characters",
            "Avoid common phrases or quotes",
            "Make it personally meaningful but not obvious"
          ],
          example: "Pizza#Mountain$Dance&2024"
        }
      ]
    },
    {
      title: "Password Management",
      icon: <Shield className="h-8 w-8 text-green-600" />,
      color: "bg-green-100 dark:bg-green-900/20",
      strategies: [
        {
          title: "Password Managers",
          description: "Use dedicated tools to generate and store passwords",
          tips: [
            "Use reputable password managers (1Password, Bitwarden, LastPass)",
            "Enable two-factor authentication on your password manager",
            "Use unique passwords for every account",
            "Regularly audit and update stored passwords"
          ],
          example: "Generated: Kx9#mP2$vL8@nQ5&wR3!"
        },
        {
          title: "Multi-Factor Authentication",
          description: "Add extra layers of security beyond passwords",
          tips: [
            "Enable 2FA on all critical accounts",
            "Use authenticator apps over SMS when possible",
            "Keep backup codes in a secure location",
            "Consider hardware security keys for high-value accounts"
          ],
          example: "Password + Phone App + Biometric"
        }
      ]
    },
    {
      title: "Password Hygiene",
      icon: <Lock className="h-8 w-8 text-purple-600" />,
      color: "bg-purple-100 dark:bg-purple-900/20",
      strategies: [
        {
          title: "Regular Updates",
          description: "Maintain password freshness and security",
          tips: [
            "Change passwords immediately after breaches",
            "Update passwords for critical accounts every 6-12 months",
            "Monitor for password breaches using tools like HaveIBeenPwned",
            "Never reuse passwords across multiple accounts"
          ],
          example: "Quarterly security review schedule"
        },
        {
          title: "Secure Storage",
          description: "Protect your passwords from unauthorized access",
          tips: [
            "Never write passwords on paper or sticky notes",
            "Don't store passwords in browsers on shared computers",
            "Use encrypted storage for password backups",
            "Avoid sharing passwords through insecure channels"
          ],
          example: "Encrypted vault with master password"
        }
      ]
    }
  ];

  const commonMistakes = [
    {
      mistake: "Using personal information",
      description: "Names, birthdays, addresses are easily guessed",
      solution: "Use random, unrelated words and numbers"
    },
    {
      mistake: "Simple substitutions",
      description: "P@ssw0rd is still easily cracked",
      solution: "Use truly random characters and longer phrases"
    },
    {
      mistake: "Reusing passwords",
      description: "One breach compromises multiple accounts",
      solution: "Unique password for every single account"
    },
    {
      mistake: "Sharing passwords",
      description: "Verbal or written sharing creates vulnerabilities",
      solution: "Use secure sharing features in password managers"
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
            Password Security Mastery
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Learn to create, manage, and maintain strong passwords that protect your digital identity.
          </p>
        </motion.div>

        {/* Password Strength Tester */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <Key className="h-6 w-6 text-indigo-600 mr-3" />
            Password Strength Tester
          </h2>
          
          <div className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={testPassword}
                onChange={(e) => setTestPassword(e.target.value)}
                placeholder="Enter a password to test its strength..."
                className="w-full p-4 pr-12 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>

            {testPassword && (
              <div className="space-y-4">
                <div className={`p-4 rounded-lg ${strength.bg}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900 dark:text-white">
                      Password Strength:
                    </span>
                    <span className={`font-bold ${strength.color}`}>
                      {strength.level}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {passwordCriteria.map((criteria, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      {criteria.test(testPassword) ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500" />
                      )}
                      <span className={`text-sm ${
                        criteria.test(testPassword) 
                          ? 'text-green-700 dark:text-green-300' 
                          : 'text-red-700 dark:text-red-300'
                      }`}>
                        {criteria.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Security Strategies */}
        <div className="space-y-12">
          {securityStrategies.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + sectionIndex * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
            >
              <div className={`p-6 ${section.color}`}>
                <div className="flex items-center">
                  {section.icon}
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white ml-4">
                    {section.title}
                  </h2>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {section.strategies.map((strategy, strategyIndex) => (
                    <motion.div
                      key={strategy.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: (sectionIndex * 0.1) + (strategyIndex * 0.05) }}
                      className="border dark:border-gray-700 rounded-lg p-6"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        {strategy.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {strategy.description}
                      </p>
                      <ul className="space-y-2 mb-4">
                        {strategy.tips.map((tip, tipIndex) => (
                          <li key={tipIndex} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                            <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                      <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Example:</span>
                        <code className="block text-sm text-indigo-600 dark:text-indigo-400 mt-1 font-mono">
                          {strategy.example}
                        </code>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Common Mistakes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
            Common Password Mistakes to Avoid
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {commonMistakes.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="border dark:border-gray-700 rounded-lg p-6"
              >
                <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-2">
                  ❌ {item.mistake}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-3">
                  {item.description}
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                  <span className="text-sm font-medium text-green-700 dark:text-green-300">
                    ✅ Solution: {item.solution}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white text-center"
        >
          <Shield className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">
            Secure Your Digital Life Today
          </h2>
          <p className="text-indigo-100 max-w-2xl mx-auto mb-6">
            Strong passwords are your first line of defense. Start implementing these practices today 
            to significantly improve your cybersecurity posture.
          </p>
          <div className="flex justify-center space-x-6">
            <div className="flex items-center">
              <Key className="h-5 w-5 mr-2" />
              <span>Strong Passwords</span>
            </div>
            <div className="flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              <span>Multi-Factor Auth</span>
            </div>
            <div className="flex items-center">
              <Lock className="h-5 w-5 mr-2" />
              <span>Password Manager</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PasswordSecurity;