import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Book, 
  Code, 
  Search, 
  ChevronRight, 
  Copy, 
  CheckCircle, 
  ExternalLink,
  Download,
  Play,
  Settings,
  Shield,
  Globe,
  Zap,
  Eye,
  Mail,
  Key,
  Users,
  HelpCircle
} from 'lucide-react';

const Documentation = () => {
  const [selectedSection, setSelectedSection] = useState('getting-started');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const documentationSections = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: <Play className="h-5 w-5" />,
      category: 'basics'
    },
    {
      id: 'api-reference',
      title: 'API Reference',
      icon: <Code className="h-5 w-5" />,
      category: 'api'
    },
    {
      id: 'url-scanning',
      title: 'URL Scanning',
      icon: <Globe className="h-5 w-5" />,
      category: 'features'
    },
    {
      id: 'email-analysis',
      title: 'Email Analysis',
      icon: <Mail className="h-5 w-5" />,
      category: 'features'
    },
    {
      id: 'authentication',
      title: 'Authentication',
      icon: <Key className="h-5 w-5" />,
      category: 'api'
    },
    {
      id: 'webhooks',
      title: 'Webhooks',
      icon: <Zap className="h-5 w-5" />,
      category: 'api'
    },
    {
      id: 'sdks',
      title: 'SDKs & Libraries',
      icon: <Download className="h-5 w-5" />,
      category: 'tools'
    },
    {
      id: 'troubleshooting',
      title: 'Troubleshooting',
      icon: <Settings className="h-5 w-5" />,
      category: 'support'
    },
    {
      id: 'faq',
      title: 'FAQ',
      icon: <HelpCircle className="h-5 w-5" />,
      category: 'support'
    }
  ];

  const categories = [
    { id: 'all', name: 'All', icon: <Book className="h-4 w-4" /> },
    { id: 'basics', name: 'Basics', icon: <Play className="h-4 w-4" /> },
    { id: 'api', name: 'API', icon: <Code className="h-4 w-4" /> },
    { id: 'features', name: 'Features', icon: <Shield className="h-4 w-4" /> },
    { id: 'tools', name: 'Tools', icon: <Download className="h-4 w-4" /> },
    { id: 'support', name: 'Support', icon: <HelpCircle className="h-4 w-4" /> }
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredSections = documentationSections.filter(section => 
    (selectedCategory === 'all' || section.category === selectedCategory) &&
    (searchTerm === '' || section.title.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getDocumentationContent = (sectionId: string) => {
    switch (sectionId) {
      case 'getting-started':
        return {
          title: 'Getting Started with CyberGenie',
          content: (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Quick Start Guide
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Get up and running with CyberGenie in just a few minutes. Follow these steps to start protecting yourself from cyber threats.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">Create Your Account</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Sign up for a free CyberGenie account to access our security tools.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">Access the Dashboard</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Navigate to your security dashboard to start scanning URLs and analyzing threats.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">Start Scanning</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Enter any suspicious URL to get instant threat analysis powered by Google Safe Browsing.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">💡 Pro Tip</h4>
                <p className="text-blue-700 dark:text-blue-300 text-sm">
                  Enable browser notifications to get real-time alerts about threats and security updates.
                </p>
              </div>
            </div>
          )
        };

      case 'api-reference':
        return {
          title: 'API Reference',
          content: (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Base URL
                </h3>
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                  <code className="text-sm font-mono">https://api.cybergenie.in/v1</code>
                  <button
                    onClick={() => copyToClipboard('https://api.cybergenie.in/v1', 'base-url')}
                    className="ml-2 text-gray-500 hover:text-gray-700"
                  >
                    {copiedCode === 'base-url' ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Authentication
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  All API requests require authentication using your API key in the header:
                </p>
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                  <pre className="text-sm font-mono text-gray-800 dark:text-gray-200">
{`curl -H "Authorization: Bearer YOUR_API_KEY" \\
     -H "Content-Type: application/json" \\
     https://api.cybergenie.in/v1/scan`}
                  </pre>
                  <button
                    onClick={() => copyToClipboard('curl -H "Authorization: Bearer YOUR_API_KEY" -H "Content-Type: application/json" https://api.cybergenie.in/v1/scan', 'auth-example')}
                    className="mt-2 text-gray-500 hover:text-gray-700"
                  >
                    {copiedCode === 'auth-example' ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Endpoints
                </h3>
                <div className="space-y-4">
                  <div className="border dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-sm bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 px-2 py-1 rounded">POST</span>
                      <span className="font-mono text-sm">/scan</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      Scan a URL for threats using Google Safe Browsing
                    </p>
                  </div>
                  <div className="border dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-sm bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">GET</span>
                      <span className="font-mono text-sm">/history</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      Retrieve your scan history and results
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        };

      case 'url-scanning':
        return {
          title: 'URL Scanning',
          content: (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  How URL Scanning Works
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Our URL scanning service uses Google Safe Browsing API combined with advanced heuristic analysis to detect malicious websites, phishing attempts, and other security threats.
                </p>
                
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg mb-4">
                  <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">🔍 Scanning Process</h4>
                  <ol className="text-yellow-700 dark:text-yellow-300 text-sm space-y-1">
                    <li>1. URL normalization and validation</li>
                    <li>2. Google Safe Browsing API threat check</li>
                    <li>3. Heuristic pattern analysis</li>
                    <li>4. Domain reputation verification</li>
                    <li>5. SSL certificate validation</li>
                    <li>6. Risk assessment and scoring</li>
                  </ol>
                </div>

                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Example Request</h4>
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                  <pre className="text-sm font-mono text-gray-800 dark:text-gray-200">
{`{
  "url": "https://suspicious-site.com",
  "options": {
    "deep_scan": true,
    "check_redirects": true
  }
}`}
                  </pre>
                </div>
              </div>
            </div>
          )
        };

      case 'faq':
        return {
          title: 'Frequently Asked Questions',
          content: (
            <div className="space-y-6">
              {[
                {
                  question: "How accurate is the threat detection?",
                  answer: "Our threat detection combines Google Safe Browsing API with advanced AI algorithms, achieving over 99.5% accuracy in identifying malicious websites and phishing attempts."
                },
                {
                  question: "Is my data safe and private?",
                  answer: "Yes, we use end-to-end encryption and follow strict privacy policies. We never store your personal browsing data and only analyze URLs you explicitly submit for scanning."
                },
                {
                  question: "How does the Google Safe Browsing integration work?",
                  answer: "We integrate with Google's Safe Browsing API to check URLs against Google's constantly updated database of malicious sites, providing real-time protection."
                },
                {
                  question: "Can I use CyberGenie for my business?",
                  answer: "Absolutely! We offer enterprise plans with advanced features, API access, bulk scanning, and dedicated support for businesses of all sizes."
                },
                {
                  question: "What browsers are supported?",
                  answer: "CyberGenie works with all modern browsers including Chrome, Firefox, Safari, and Edge. We also offer browser extensions for enhanced protection."
                },
                {
                  question: "How do I report false positives?",
                  answer: "You can report false positives through our dashboard or contact our support team. We continuously improve our algorithms based on user feedback."
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="border dark:border-gray-700 rounded-lg p-6"
                >
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    {faq.question}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    {faq.answer}
                  </p>
                </motion.div>
              ))}
            </div>
          )
        };

      default:
        return {
          title: 'Documentation',
          content: <div>Select a section from the sidebar to view documentation.</div>
        };
    }
  };

  const currentContent = getDocumentationContent(selectedSection);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Documentation
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive guides, API references, and tutorials to help you get the most out of CyberGenie.
          </p>
        </motion.div>

        {/* Search and Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {category.icon}
                  <span className="ml-2">{category.name}</span>
                </button>
              ))}
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search documentation..."
                className="pl-10 pr-4 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500 w-full lg:w-80"
              />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Documentation Sections
              </h3>
              <nav className="space-y-2">
                {filteredSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setSelectedSection(section.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${
                      selectedSection === section.id
                        ? 'bg-indigo-100 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <div className="flex items-center">
                      {section.icon}
                      <span className="ml-2 text-sm">{section.title}</span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ))}
              </nav>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-3"
          >
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {currentContent.title}
              </h2>
              {currentContent.content}
            </div>
          </motion.div>
        </div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white"
        >
          <h2 className="text-2xl font-bold text-center mb-8">
            Quick Access
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <Shield className="h-8 w-8 mx-auto mb-2" />
              <h3 className="font-semibold mb-2">Start Scanning</h3>
              <p className="text-indigo-100 text-sm mb-3">
                Begin protecting yourself with our URL scanner
              </p>
              <button className="text-sm bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                Go to Dashboard
              </button>
            </div>
            <div className="text-center">
              <Code className="h-8 w-8 mx-auto mb-2" />
              <h3 className="font-semibold mb-2">API Access</h3>
              <p className="text-indigo-100 text-sm mb-3">
                Integrate CyberGenie into your applications
              </p>
              <button className="text-sm bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                Get API Key
              </button>
            </div>
            <div className="text-center">
              <Users className="h-8 w-8 mx-auto mb-2" />
              <h3 className="font-semibold mb-2">Get Support</h3>
              <p className="text-indigo-100 text-sm mb-3">
                Need help? Our team is here to assist you
              </p>
              <button className="text-sm bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Documentation;