import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Clock, 
  Users, 
  Star, 
  BookOpen, 
  Shield, 
  Eye, 
  Lock, 
  Globe, 
  Smartphone,
  Filter,
  Search,
  TrendingUp,
  Award,
  PlayCircle,
  Download
} from 'lucide-react';

const VideoTutorials = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Videos', icon: <Play className="h-4 w-4" /> },
    { id: 'basics', name: 'Security Basics', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'threats', name: 'Threat Analysis', icon: <Shield className="h-4 w-4" /> },
    { id: 'tools', name: 'Security Tools', icon: <Eye className="h-4 w-4" /> },
    { id: 'advanced', name: 'Advanced Topics', icon: <Lock className="h-4 w-4" /> }
  ];

  const levels = [
    { id: 'all', name: 'All Levels' },
    { id: 'beginner', name: 'Beginner' },
    { id: 'intermediate', name: 'Intermediate' },
    { id: 'advanced', name: 'Advanced' }
  ];

  const videoTutorials = [
    {
      id: 1,
      title: "Identifying Phishing Emails: A Complete Guide",
      category: "basics",
      level: "beginner",
      duration: "12:45",
      views: 125000,
      rating: 4.9,
      instructor: "Dr. Sarah Chen",
      description: "Learn to spot phishing emails with real examples and hands-on analysis. This comprehensive tutorial covers all the red flags and verification techniques.",
      thumbnail: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "Email header analysis",
        "Suspicious link detection",
        "Social engineering tactics",
        "Verification techniques",
        "Reporting procedures"
      ],
      resources: [
        "Email analysis checklist",
        "Phishing examples database",
        "Verification templates"
      ],
      publishedAt: "2024-03-15",
      featured: true,
      difficulty: "Easy to follow",
      videoUrl: "#"
    },
    {
      id: 2,
      title: "Password Security: From Weak to Unbreakable",
      category: "basics",
      level: "beginner",
      duration: "18:30",
      views: 98000,
      rating: 4.8,
      instructor: "Michael Rodriguez",
      description: "Transform your password security with proven techniques for creating, managing, and protecting strong passwords.",
      thumbnail: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "Password creation strategies",
        "Password manager setup",
        "Two-factor authentication",
        "Biometric security",
        "Password breach response"
      ],
      resources: [
        "Password strength calculator",
        "MFA setup guides",
        "Security audit checklist"
      ],
      publishedAt: "2024-03-12",
      featured: true,
      difficulty: "Beginner friendly",
      videoUrl: "#"
    },
    {
      id: 3,
      title: "Advanced Threat Hunting Techniques",
      category: "advanced",
      level: "advanced",
      duration: "45:20",
      views: 34000,
      rating: 4.9,
      instructor: "Alex Thompson",
      description: "Master advanced threat hunting methodologies used by cybersecurity professionals to proactively identify and neutralize threats.",
      thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "Threat hunting frameworks",
        "IOC development and analysis",
        "SIEM query optimization",
        "Behavioral analysis techniques",
        "Threat intelligence integration"
      ],
      resources: [
        "Threat hunting playbooks",
        "SIEM query templates",
        "IOC analysis tools"
      ],
      publishedAt: "2024-03-10",
      featured: true,
      difficulty: "Expert level",
      videoUrl: "#"
    },
    {
      id: 4,
      title: "Mobile Security: Protecting Your Digital Life",
      category: "basics",
      level: "intermediate",
      duration: "22:15",
      views: 76000,
      rating: 4.7,
      instructor: "Lisa Park",
      description: "Comprehensive mobile security guide covering smartphones, tablets, and mobile apps with practical protection strategies.",
      thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "Mobile malware protection",
        "App security assessment",
        "Public Wi-Fi safety",
        "Mobile payment security",
        "Device encryption setup"
      ],
      resources: [
        "Mobile security checklist",
        "App permission guide",
        "Wi-Fi security tools"
      ],
      publishedAt: "2024-03-08",
      featured: false,
      difficulty: "Intermediate",
      videoUrl: "#"
    },
    {
      id: 5,
      title: "Web Application Security Testing",
      category: "tools",
      level: "advanced",
      duration: "38:45",
      views: 45000,
      rating: 4.8,
      instructor: "David Kim",
      description: "Learn to perform comprehensive web application security testing using industry-standard tools and methodologies.",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "OWASP Top 10 vulnerabilities",
        "Automated scanning tools",
        "Manual testing techniques",
        "SQL injection detection",
        "XSS vulnerability assessment"
      ],
      resources: [
        "Testing methodology guide",
        "Vulnerability scanner configs",
        "Reporting templates"
      ],
      publishedAt: "2024-03-06",
      featured: false,
      difficulty: "Technical expertise required",
      videoUrl: "#"
    },
    {
      id: 6,
      title: "Social Engineering: Psychology of Cyber Attacks",
      category: "threats",
      level: "intermediate",
      duration: "28:10",
      views: 67000,
      rating: 4.6,
      instructor: "Dr. Emily Watson",
      description: "Understand the psychological tactics used by cybercriminals and learn to defend against social engineering attacks.",
      thumbnail: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "Psychology of persuasion",
        "Common manipulation tactics",
        "Verification procedures",
        "Building resistance to manipulation",
        "Organizational defense strategies"
      ],
      resources: [
        "Social engineering checklist",
        "Verification procedures",
        "Training materials"
      ],
      publishedAt: "2024-03-04",
      featured: false,
      difficulty: "Moderate complexity",
      videoUrl: "#"
    },
    {
      id: 7,
      title: "Incident Response: From Detection to Recovery",
      category: "advanced",
      level: "advanced",
      duration: "52:30",
      views: 28000,
      rating: 4.9,
      instructor: "James Wilson",
      description: "Master incident response procedures with real-world scenarios and step-by-step recovery processes.",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "Incident classification",
        "Response team coordination",
        "Evidence collection and preservation",
        "Communication strategies",
        "Recovery and lessons learned"
      ],
      resources: [
        "Incident response playbook",
        "Communication templates",
        "Recovery checklists"
      ],
      publishedAt: "2024-03-02",
      featured: true,
      difficulty: "Professional level",
      videoUrl: "#"
    },
    {
      id: 8,
      title: "Cloud Security Architecture Deep Dive",
      category: "advanced",
      level: "advanced",
      duration: "41:15",
      views: 39000,
      rating: 4.7,
      instructor: "Maria Gonzalez",
      description: "Comprehensive guide to designing and implementing secure cloud architectures across major cloud platforms.",
      thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      topics: [
        "Cloud security models",
        "Identity and access management",
        "Network security in the cloud",
        "Data protection strategies",
        "Compliance and governance"
      ],
      resources: [
        "Architecture templates",
        "Security configuration guides",
        "Compliance checklists"
      ],
      publishedAt: "2024-02-28",
      featured: false,
      difficulty: "Advanced technical knowledge",
      videoUrl: "#"
    }
  ];

  const filteredVideos = videoTutorials.filter(video => {
    const categoryMatch = selectedCategory === 'all' || video.category === selectedCategory;
    const levelMatch = selectedLevel === 'all' || video.level === selectedLevel;
    const searchMatch = searchTerm === '' || 
      video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      video.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      video.topics.some(topic => topic.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return categoryMatch && levelMatch && searchMatch;
  });

  const featuredVideos = videoTutorials.filter(video => video.featured);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'intermediate':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'advanced':
        return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const formatViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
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
            Cybersecurity Video Tutorials
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Learn cybersecurity through expert-led video tutorials covering everything from basic protection to advanced threat analysis.
          </p>
        </motion.div>

        {/* Featured Videos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <Star className="h-6 w-6 text-yellow-500 mr-2" />
            Featured Tutorials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="h-16 w-16 text-white" />
                  </div>
                  <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                  <div className="absolute top-2 left-2 bg-yellow-500 text-black px-2 py-1 rounded text-xs font-medium">
                    Featured
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(video.level)}`}>
                      {video.level}
                    </span>
                    <div className="flex items-center text-yellow-500">
                      <Star className="h-4 w-4 mr-1" />
                      <span className="text-sm">{video.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {video.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    By {video.instructor}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {formatViews(video.views)} views
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {video.duration}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500" />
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

            {/* Level and Search */}
            <div className="flex items-center space-x-4">
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 rounded-lg text-sm"
              >
                {levels.map((level) => (
                  <option key={level.id} value={level.id}>
                    {level.name}
                  </option>
                ))}
              </select>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search tutorials..."
                  className="pl-10 pr-4 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500 w-64"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="md:flex">
                <div className="md:w-1/3 relative group cursor-pointer">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="h-12 w-12 text-white" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                  {video.featured && (
                    <div className="absolute top-2 left-2 bg-yellow-500 text-black px-2 py-1 rounded text-xs font-medium">
                      Featured
                    </div>
                  )}
                </div>

                <div className="md:w-2/3 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(video.level)}`}>
                      {video.level}
                    </span>
                    <div className="flex items-center text-yellow-500">
                      <Star className="h-4 w-4 mr-1" />
                      <span className="text-sm">{video.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {video.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                    By {video.instructor}
                  </p>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                    {video.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Topics Covered:
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {video.topics.slice(0, 3).map((topic, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded text-gray-700 dark:text-gray-300"
                        >
                          {topic}
                        </span>
                      ))}
                      {video.topics.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded text-gray-500">
                          +{video.topics.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {formatViews(video.views)}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {video.duration}
                      </div>
                    </div>
                    <span>{new Date(video.publishedAt).toLocaleDateString()}</span>
                  </div>

                  <div className="flex space-x-2">
                    <button className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                      <Play className="h-4 w-4 mr-2" />
                      Watch Now
                    </button>
                    <button className="inline-flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Learning Path Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Recommended Learning Paths
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Security Fundamentals",
                level: "Beginner",
                duration: "2-3 hours",
                videos: ["Identifying Phishing Emails", "Password Security", "Mobile Security"],
                description: "Start your cybersecurity journey with essential protection skills"
              },
              {
                title: "Threat Analysis",
                level: "Intermediate",
                duration: "4-5 hours",
                videos: ["Social Engineering", "Web App Security", "Incident Response"],
                description: "Develop skills to identify and analyze various cyber threats"
              },
              {
                title: "Advanced Security",
                level: "Advanced",
                duration: "6-8 hours",
                videos: ["Threat Hunting", "Cloud Security", "Zero Trust Architecture"],
                description: "Master advanced security concepts and enterprise-level protection"
              }
            ].map((path, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="border dark:border-gray-700 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {path.title}
                  </h3>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(path.level.toLowerCase())}`}>
                    {path.level}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                  {path.description}
                </p>
                <div className="space-y-2 mb-4">
                  {path.videos.map((videoTitle, i) => (
                    <div key={i} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <PlayCircle className="h-4 w-4 mr-2 text-indigo-600" />
                      {videoTitle}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {path.duration}
                  </div>
                  <button className="text-indigo-600 dark:text-indigo-400 hover:underline">
                    Start Path
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white"
        >
          <div className="text-center mb-8">
            <TrendingUp className="h-12 w-12 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">
              Learning Impact Statistics
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">500K+</div>
              <div className="text-indigo-100">Total Views</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">25K+</div>
              <div className="text-indigo-100">Active Learners</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">4.8</div>
              <div className="text-indigo-100">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">95%</div>
              <div className="text-indigo-100">Completion Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default VideoTutorials;