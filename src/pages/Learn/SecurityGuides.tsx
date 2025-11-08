import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Lock, 
  Eye, 
  Users, 
  Globe, 
  Smartphone, 
  Mail, 
  Key, 
  Download,
  BookOpen,
  CheckCircle,
  AlertTriangle,
  Info,
  Star,
  Clock,
  Target,
  Zap
} from 'lucide-react';

const SecurityGuides = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const categories = [
    { id: 'all', name: 'All Guides', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'personal', name: 'Personal Security', icon: <Users className="h-4 w-4" /> },
    { id: 'business', name: 'Business Security', icon: <Shield className="h-4 w-4" /> },
    { id: 'technical', name: 'Technical Guides', icon: <Zap className="h-4 w-4" /> },
    { id: 'mobile', name: 'Mobile Security', icon: <Smartphone className="h-4 w-4" /> }
  ];

  const levels = [
    { id: 'all', name: 'All Levels' },
    { id: 'beginner', name: 'Beginner' },
    { id: 'intermediate', name: 'Intermediate' },
    { id: 'advanced', name: 'Advanced' },
    { id: 'expert', name: 'Expert' }
  ];

  const securityGuides = [
    {
      id: 1,
      title: "Complete Email Security Guide",
      category: "personal",
      level: "beginner",
      duration: "15 min read",
      rating: 4.9,
      downloads: 15420,
      description: "Comprehensive guide to protecting yourself from email-based threats including phishing, malware, and social engineering attacks.",
      topics: [
        "Identifying phishing emails",
        "Email authentication (SPF, DKIM, DMARC)",
        "Safe email practices",
        "Email encryption basics",
        "Reporting suspicious emails"
      ],
      tools: ["Email headers analyzer", "Phishing simulator", "Security checklist"],
      lastUpdated: "2024-03-15",
      featured: true,
      downloadUrl: "/guides/email-security.pdf"
    },
    {
      id: 2,
      title: "Password Security Masterclass",
      category: "personal",
      level: "intermediate",
      duration: "20 min read",
      rating: 4.8,
      downloads: 12350,
      description: "Master the art of password security with advanced techniques for creating, managing, and protecting your digital credentials.",
      topics: [
        "Advanced password creation techniques",
        "Password manager setup and usage",
        "Multi-factor authentication implementation",
        "Biometric security options",
        "Password breach response"
      ],
      tools: ["Password strength tester", "MFA setup guide", "Breach checker"],
      lastUpdated: "2024-03-10",
      featured: true,
      downloadUrl: "/guides/password-security.pdf"
    },
    {
      id: 3,
      title: "Small Business Cybersecurity Framework",
      category: "business",
      level: "intermediate",
      duration: "45 min read",
      rating: 4.7,
      downloads: 8920,
      description: "Complete cybersecurity framework designed specifically for small and medium-sized businesses with limited IT resources.",
      topics: [
        "Risk assessment methodology",
        "Essential security controls",
        "Employee training programs",
        "Incident response planning",
        "Compliance requirements",
        "Budget-friendly security solutions"
      ],
      tools: ["Risk assessment template", "Security policy templates", "Training materials"],
      lastUpdated: "2024-03-08",
      featured: false,
      downloadUrl: "/guides/smb-security.pdf"
    },
    {
      id: 4,
      title: "Advanced Threat Detection and Response",
      category: "technical",
      level: "advanced",
      duration: "60 min read",
      rating: 4.9,
      downloads: 5670,
      description: "Technical guide for implementing advanced threat detection, analysis, and response capabilities in enterprise environments.",
      topics: [
        "SIEM implementation and tuning",
        "Threat hunting methodologies",
        "Incident response automation",
        "Forensic analysis techniques",
        "Threat intelligence integration",
        "Advanced persistent threat detection"
      ],
      tools: ["SIEM configuration templates", "Threat hunting playbooks", "Forensic checklists"],
      lastUpdated: "2024-03-12",
      featured: true,
      downloadUrl: "/guides/advanced-threat-detection.pdf"
    },
    {
      id: 5,
      title: "Mobile Device Security Essentials",
      category: "mobile",
      level: "beginner",
      duration: "25 min read",
      rating: 4.6,
      downloads: 11200,
      description: "Essential security practices for protecting smartphones, tablets, and other mobile devices from modern threats.",
      topics: [
        "Mobile malware protection",
        "App security and permissions",
        "Public Wi-Fi safety",
        "Mobile device management",
        "BYOD security policies",
        "Mobile payment security"
      ],
      tools: ["Mobile security checklist", "App permission analyzer", "Wi-Fi security guide"],
      lastUpdated: "2024-03-05",
      featured: false,
      downloadUrl: "/guides/mobile-security.pdf"
    },
    {
      id: 6,
      title: "Zero Trust Architecture Implementation",
      category: "technical",
      level: "expert",
      duration: "90 min read",
      rating: 4.8,
      downloads: 3450,
      description: "Comprehensive guide to implementing zero trust security architecture in modern enterprise environments.",
      topics: [
        "Zero trust principles and concepts",
        "Identity and access management",
        "Network micro-segmentation",
        "Continuous verification strategies",
        "Cloud security integration",
        "Implementation roadmap"
      ],
      tools: ["Architecture templates", "Implementation checklists", "Vendor comparison matrix"],
      lastUpdated: "2024-03-18",
      featured: true,
      downloadUrl: "/guides/zero-trust.pdf"
    },
    {
      id: 7,
      title: "Social Engineering Defense Strategies",
      category: "personal",
      level: "intermediate",
      duration: "30 min read",
      rating: 4.7,
      downloads: 9870,
      description: "Learn to recognize and defend against social engineering attacks that target human psychology rather than technology.",
      topics: [
        "Psychology of social engineering",
        "Common attack techniques",
        "Verification procedures",
        "Building security awareness",
        "Organizational defense strategies",
        "Training and simulation programs"
      ],
      tools: ["Social engineering simulator", "Verification templates", "Awareness materials"],
      lastUpdated: "2024-03-07",
      featured: false,
      downloadUrl: "/guides/social-engineering.pdf"
    },
    {
      id: 8,
      title: "Cloud Security Best Practices",
      category: "business",
      level: "advanced",
      duration: "50 min read",
      rating: 4.8,
      downloads: 6780,
      description: "Comprehensive guide to securing cloud infrastructure, applications, and data across major cloud platforms.",
      topics: [
        "Cloud security fundamentals",
        "Identity and access management in the cloud",
        "Data encryption and key management",
        "Network security in cloud environments",
        "Compliance and governance",
        "Multi-cloud security strategies"
      ],
      tools: ["Cloud security checklists", "Configuration templates", "Compliance matrices"],
      lastUpdated: "2024-03-14",
      featured: true,
      downloadUrl: "/guides/cloud-security.pdf"
    }
  ];

  const filteredGuides = securityGuides.filter(guide => {
    const categoryMatch = selectedCategory === 'all' || guide.category === selectedCategory;
    const levelMatch = selectedLevel === 'all' || guide.level === selectedLevel;
    return categoryMatch && levelMatch;
  });

  const featuredGuides = securityGuides.filter(guide => guide.featured);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'intermediate':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'advanced':
        return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20';
      case 'expert':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Comprehensive Security Guides
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Expert-curated security guides covering everything from basic protection to advanced enterprise security strategies.
          </p>
        </motion.div>

        {/* Featured Guides */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <Star className="h-6 w-6 text-yellow-500 mr-2" />
            Featured Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredGuides.map((guide, index) => (
              <motion.div
                key={guide.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(guide.level)}`}>
                      {guide.level}
                    </span>
                    <div className="flex items-center text-yellow-500">
                      <Star className="h-4 w-4 mr-1" />
                      <span className="text-sm">{guide.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    {guide.description.substring(0, 100)}...
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {guide.duration}
                    </div>
                    <div className="flex items-center">
                      <Download className="h-4 w-4 mr-1" />
                      {guide.downloads.toLocaleString()}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Filter Guides
              </h3>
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
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Difficulty Level
              </label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 rounded-lg"
              >
                {levels.map((level) => (
                  <option key={level.id} value={level.id}>
                    {level.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredGuides.map((guide, index) => (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(guide.level)}`}>
                        {guide.level}
                      </span>
                      {guide.featured && (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200 text-xs rounded font-medium">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {guide.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {guide.description}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    What You'll Learn:
                  </h4>
                  <ul className="space-y-1">
                    {guide.topics.slice(0, 3).map((topic, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        {topic}
                      </li>
                    ))}
                    {guide.topics.length > 3 && (
                      <li className="text-sm text-gray-500 dark:text-gray-400">
                        +{guide.topics.length - 3} more topics
                      </li>
                    )}
                  </ul>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Included Tools:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {guide.tools.map((tool, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 text-xs rounded"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {guide.duration}
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-1 text-yellow-500" />
                      {guide.rating}
                    </div>
                    <div className="flex items-center">
                      <Download className="h-4 w-4 mr-1" />
                      {guide.downloads.toLocaleString()}
                    </div>
                  </div>
                  <span>Updated: {new Date(guide.lastUpdated).toLocaleDateString()}</span>
                </div>

                <div className="flex space-x-3">
                  <button className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                    <Eye className="h-4 w-4 mr-2" />
                    Read Guide
                  </button>
                  <button className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Security Framework Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white"
        >
          <div className="text-center mb-8">
            <Shield className="h-12 w-12 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">
              Complete Security Framework
            </h2>
            <p className="text-indigo-100 max-w-2xl mx-auto">
              Our guides follow industry-standard frameworks including NIST, ISO 27001, and CIS Controls 
              to ensure comprehensive and practical security implementation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <Target className="h-8 w-8 mx-auto mb-2" />
              <h3 className="font-semibold mb-2">Risk-Based Approach</h3>
              <p className="text-indigo-100 text-sm">
                Prioritize security measures based on actual risk assessment and business impact
              </p>
            </div>
            <div className="text-center">
              <Users className="h-8 w-8 mx-auto mb-2" />
              <h3 className="font-semibold mb-2">Human-Centered Security</h3>
              <p className="text-indigo-100 text-sm">
                Focus on user education and awareness as the foundation of effective security
              </p>
            </div>
            <div className="text-center">
              <Zap className="h-8 w-8 mx-auto mb-2" />
              <h3 className="font-semibold mb-2">Continuous Improvement</h3>
              <p className="text-indigo-100 text-sm">
                Regular updates and improvements based on emerging threats and best practices
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quick Start Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Quick Start Security Checklist
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Immediate Actions",
                icon: <AlertTriangle className="h-6 w-6 text-red-600" />,
                items: [
                  "Enable 2FA on all accounts",
                  "Update all passwords",
                  "Install security updates",
                  "Review account permissions"
                ]
              },
              {
                title: "This Week",
                icon: <Clock className="h-6 w-6 text-orange-600" />,
                items: [
                  "Set up password manager",
                  "Review privacy settings",
                  "Install security software",
                  "Backup important data"
                ]
              },
              {
                title: "This Month",
                icon: <Target className="h-6 w-6 text-blue-600" />,
                items: [
                  "Complete security training",
                  "Audit all online accounts",
                  "Review financial statements",
                  "Update emergency contacts"
                ]
              },
              {
                title: "Ongoing",
                icon: <Zap className="h-6 w-6 text-green-600" />,
                items: [
                  "Monitor security alerts",
                  "Stay informed about threats",
                  "Regular security reviews",
                  "Share knowledge with others"
                ]
              }
            ].map((section, index) => (
              <div key={index} className="border dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-center mb-3">
                  {section.icon}
                  <h3 className="font-semibold text-gray-900 dark:text-white ml-2">
                    {section.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2 mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SecurityGuides;