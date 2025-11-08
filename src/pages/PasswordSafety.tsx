import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Key, Shield, Eye, EyeOff, CheckCircle, XCircle, AlertTriangle, Lock, Zap, Users, Clock } from 'lucide-react';

const PasswordSafety = () => {
  const [testPassword, setTestPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const passwordCriteria = [
    { label: 'At least 12 characters', test: (pwd: string) => pwd.length >= 12, weight: 20 },
    { label: 'Contains uppercase letter', test: (pwd: string) => /[A-Z]/.test(pwd), weight: 15 },
    { label: 'Contains lowercase letter', test: (pwd: string) => /[a-z]/.test(pwd), weight: 15 },
    { label: 'Contains number', test: (pwd: string) => /\d/.test(pwd), weight: 15 },
    { label: 'Contains special character', test: (pwd: string) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd), weight: 15 },
    { label: 'No common patterns', test: (pwd: string) => !/123|abc|password|qwerty|admin/i.test(pwd), weight: 20 },
  ];

  const calculateStrength = (password: string) => {
    const passedCriteria = passwordCriteria.filter(criteria => criteria.test(password));
    const score = passedCriteria.reduce((sum, criteria) => sum + criteria.weight, 0);
    
    if (score <= 40) return { level: 'Weak', color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/20', percentage: (score / 100) * 100 };
    if (score <= 70) return { level: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100 dark:bg-yellow-900/20', percentage: (score / 100) * 100 };
    return { level: 'Strong', color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/20', percentage: (score / 100) * 100 };
  };

  const strength = calculateStrength(testPassword);

  const securityTips = [
    {
      title: "Use a Password Manager",
      icon: <Key className="h-6 w-6 text-blue-600" />,
      description: "Let technology handle the complexity of password management",
      tips: [
        "Generate unique passwords for every account",
        "Store passwords in encrypted vaults",
        "Auto-fill credentials securely",
        "Sync across all your devices"
      ]
    },
    {
      title: "Enable Two-Factor Authentication",
      icon: <Shield className="h-6 w-6 text-green-600" />,
      description: "Add an extra layer of security beyond passwords",
      tips: [
        "Use authenticator apps over SMS when possible",
        "Keep backup codes in a secure location",
        "Enable 2FA on all critical accounts",
        "Consider hardware security keys"
      ]
    },
    {
      title: "Regular Security Audits",
      icon: <Eye className="h-6 w-6 text-purple-600" />,
      description: "Regularly review and update your password security",
      tips: [
        "Check for password breaches monthly",
        "Update passwords after security incidents",
        "Remove unused accounts",
        "Review account permissions"
      ]
    },
    {
      title: "Secure Password Recovery",
      icon: <Lock className="h-6 w-6 text-orange-600" />,
      description: "Protect your account recovery options",
      tips: [
        "Use secure recovery email addresses",
        "Set up multiple recovery methods",
        "Keep recovery information updated",
        "Use non-obvious security questions"
      ]
    }
  ];

  const commonMistakes = [
    {
      mistake: "Using personal information",
      example: "john1985, birthday123",
      solution: "Use random, unrelated words and numbers",
      severity: "High"
    },
    {
      mistake: "Simple character substitutions",
      example: "P@ssw0rd, 123456!",
      solution: "Use truly random characters and longer phrases",
      severity: "Medium"
    },
    {
      mistake: "Reusing passwords",
      example: "Same password for email, banking, social media",
      solution: "Unique password for every single account",
      severity: "Critical"
    },
    {
      mistake: "Sharing passwords",
      example: "Telling colleagues, writing on sticky notes",
      solution: "Use secure sharing features in password managers",
      severity: "High"
    }
  ];

  const passwordStrategies = [
    {
      strategy: "Passphrase Method",
      example: "correct-horse-battery-staple-2024!",
      description: "Use 4-6 random words with separators and numbers",
      strength: "Very Strong",
      memorability: "High"
    },
    {
      strategy: "Acronym Method",
      example: "ILt0G2tS@8aM! (I Love to Go 2 the Store @ 8 and More!)",
      description: "Create acronyms from memorable sentences",
      strength: "Strong",
      memorability: "Medium"
    },
    {
      strategy: "Random Generation",
      example: "Kx9#mP2$vL8@nQ5&wR3!",
      description: "Use password managers to generate random passwords",
      strength: "Maximum",
      memorability: "Low (requires manager)"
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
            Password Safety & Security
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Master password security with our comprehensive guide, interactive tools, and expert recommendations.
          </p>
        </motion.div>

        {/* Interactive Password Strength Tester */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <Zap className="h-6 w-6 text-indigo-600 mr-3" />
            Interactive Password Strength Meter
          </h2>
          
          <div className="space-y-6">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={testPassword}
                onChange={(e) => setTestPassword(e.target.value)}
                placeholder="Enter a password to test its strength..."
                className="w-full p-4 pr-12 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500 text-lg"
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
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className={`p-4 rounded-lg ${strength.bg}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900 dark:text-white">
                      Password Strength:
                    </span>
                    <span className={`font-bold ${strength.color}`}>
                      {strength.level}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${
                        strength.level === 'Weak' ? 'bg-red-500' :
                        strength.level === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${strength.percentage}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {passwordCriteria.map((criteria, index) => (
                    <div key={index} className="flex items-center space-x-3">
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
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Password Strategies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Password Creation Strategies
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {passwordStrategies.map((strategy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="border dark:border-gray-700 rounded-lg p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {strategy.strategy}
                </h3>
                <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg mb-4">
                  <code className="text-sm text-indigo-600 dark:text-indigo-400 font-mono break-all">
                    {strategy.example}
                  </code>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                  {strategy.description}
                </p>
                <div className="flex justify-between text-sm">
                  <span className={`font-medium ${
                    strategy.strength === 'Maximum' ? 'text-green-600' :
                    strategy.strength === 'Very Strong' ? 'text-blue-600' :
                    'text-yellow-600'
                  }`}>
                    {strategy.strength}
                  </span>
                  <span className="text-gray-500">
                    {strategy.memorability}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Security Tips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {securityTips.map((tip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
            >
              <div className="flex items-center mb-4">
                {tip.icon}
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white ml-3">
                  {tip.title}
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {tip.description}
              </p>
              <ul className="space-y-2">
                {tip.tips.map((tipItem, tipIndex) => (
                  <li key={tipIndex} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                    {tipItem}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Common Mistakes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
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
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-red-600 dark:text-red-400">
                    ❌ {item.mistake}
                  </h3>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    item.severity === 'Critical' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200' :
                    item.severity === 'High' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-200' :
                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200'
                  }`}>
                    {item.severity}
                  </span>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg mb-3">
                  <span className="text-sm text-red-700 dark:text-red-300 font-mono">
                    Example: {item.example}
                  </span>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                  <span className="text-sm font-medium text-green-700 dark:text-green-300">
                    ✅ Solution: {item.solution}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PasswordSafety;