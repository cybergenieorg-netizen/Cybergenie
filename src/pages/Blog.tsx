import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Calendar, 
  User, 
  Clock, 
  Tag, 
  Search, 
  Filter,
  TrendingUp,
  Shield,
  AlertTriangle,
  Globe,
  Eye,
  ThumbsUp,
  Share2,
  Bookmark
} from 'lucide-react';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Posts', icon: <BookOpen className="h-4 w-4" />, count: 156 },
    { id: 'threat-intelligence', name: 'Threat Intelligence', icon: <AlertTriangle className="h-4 w-4" />, count: 42 },
    { id: 'security-tips', name: 'Security Tips', icon: <Shield className="h-4 w-4" />, count: 38 },
    { id: 'industry-news', name: 'Industry News', icon: <Globe className="h-4 w-4" />, count: 29 },
    { id: 'case-studies', name: 'Case Studies', icon: <Eye className="h-4 w-4" />, count: 23 },
    { id: 'product-updates', name: 'Product Updates', icon: <TrendingUp className="h-4 w-4" />, count: 24 }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "The Rise of AI-Powered Phishing: What You Need to Know",
      slug: "ai-powered-phishing-2024",
      excerpt: "Cybercriminals are increasingly using artificial intelligence to create more sophisticated and convincing phishing attacks. Learn how to identify and protect yourself from these advanced threats.",
      content: "As artificial intelligence becomes more accessible, cybercriminals are leveraging these powerful tools to create increasingly sophisticated phishing attacks...",
      category: "threat-intelligence",
      author: {
        name: "Dr. Sarah Chen",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        role: "Chief Technology Officer"
      },
      publishedAt: "2024-03-15T10:00:00Z",
      readTime: "8 min read",
      views: 2847,
      likes: 156,
      tags: ["AI", "phishing", "machine-learning", "cybersecurity"],
      featured: true,
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Mobile Security in 2024: Essential Protection Strategies",
      slug: "mobile-security-strategies-2024",
      excerpt: "With mobile devices becoming primary targets for cybercriminals, it's crucial to implement comprehensive mobile security strategies. This guide covers the latest threats and protection methods.",
      content: "Mobile devices have become the primary gateway to our digital lives, making them attractive targets for cybercriminals...",
      category: "security-tips",
      author: {
        name: "Michael Rodriguez",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        role: "Chief Security Officer"
      },
      publishedAt: "2024-03-12T14:30:00Z",
      readTime: "12 min read",
      views: 1923,
      likes: 89,
      tags: ["mobile-security", "smartphones", "apps", "privacy"],
      featured: true,
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Breaking: Major Healthcare Provider Data Breach Analysis",
      slug: "healthcare-breach-analysis-march-2024",
      excerpt: "A detailed analysis of the recent healthcare data breach affecting 2.3 million patients. We examine the attack vectors, impact, and lessons learned for the healthcare industry.",
      content: "The healthcare industry continues to be a prime target for cybercriminals due to the valuable nature of medical data...",
      category: "case-studies",
      author: {
        name: "Emily Watson",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        role: "Security Analyst"
      },
      publishedAt: "2024-03-10T09:15:00Z",
      readTime: "15 min read",
      views: 3456,
      likes: 234,
      tags: ["healthcare", "data-breach", "HIPAA", "analysis"],
      featured: false,
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "CyberGenie 2.0: Enhanced AI Protection Features",
      slug: "cybergenie-2-0-ai-features",
      excerpt: "Introducing our latest AI-powered features including real-time threat prediction, behavioral analysis, and enhanced Gmail integration for comprehensive protection.",
      content: "We're excited to announce the launch of CyberGenie 2.0, featuring groundbreaking AI capabilities...",
      category: "product-updates",
      author: {
        name: "Alex Thompson",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        role: "VP of Engineering"
      },
      publishedAt: "2024-03-08T16:00:00Z",
      readTime: "6 min read",
      views: 1567,
      likes: 78,
      tags: ["product-update", "AI", "features", "gmail"],
      featured: false,
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      title: "Zero Trust Architecture: Implementation Guide for SMBs",
      slug: "zero-trust-smb-implementation",
      excerpt: "Small and medium businesses can benefit greatly from zero trust security principles. This practical guide shows how to implement zero trust on a budget.",
      content: "Zero trust security is no longer just for large enterprises. Small and medium businesses can implement these principles...",
      category: "security-tips",
      author: {
        name: "Lisa Park",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        role: "Security Consultant"
      },
      publishedAt: "2024-03-05T11:45:00Z",
      readTime: "10 min read",
      views: 1234,
      likes: 67,
      tags: ["zero-trust", "SMB", "architecture", "implementation"],
      featured: false,
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      title: "Global Cybersecurity Trends: Q1 2024 Report",
      slug: "cybersecurity-trends-q1-2024",
      excerpt: "Our quarterly analysis of global cybersecurity trends, including emerging threats, attack patterns, and industry developments that are shaping the security landscape.",
      content: "The first quarter of 2024 has seen significant developments in the cybersecurity landscape...",
      category: "industry-news",
      author: {
        name: "David Kim",
        avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        role: "Threat Intelligence Analyst"
      },
      publishedAt: "2024-03-01T08:00:00Z",
      readTime: "18 min read",
      views: 4123,
      likes: 189,
      tags: ["trends", "report", "Q1-2024", "global"],
      featured: true,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const categoryMatch = selectedCategory === 'all' || post.category === selectedCategory;
    const searchMatch = searchTerm === '' || 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return categoryMatch && searchMatch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatViews = (views: number) => {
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
            CyberGenie Security Blog
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Stay informed with the latest cybersecurity insights, threat intelligence, and security best practices from our expert team.
          </p>
        </motion.div>

        {/* Featured Posts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Featured Articles
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.slice(0, 2).map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="px-2 py-1 bg-indigo-100 dark:bg-indigo-900/20 text-indigo-800 dark:text-indigo-200 text-xs rounded-full">
                      {categories.find(c => c.id === post.category)?.name}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="w-8 h-8 rounded-full"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {post.author.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {formatDate(post.publishedAt)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        {formatViews(post.views)}
                      </div>
                      <div className="flex items-center">
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        {post.likes}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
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
                  <span className="ml-2 text-xs bg-white bg-opacity-20 px-2 py-1 rounded-full">
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search articles..."
                className="pl-10 pr-4 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500 w-full lg:w-80"
              />
            </div>
          </div>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="px-2 py-1 bg-indigo-100 dark:bg-indigo-900/20 text-indigo-800 dark:text-indigo-200 text-xs rounded-full">
                          {categories.find(c => c.id === post.category)?.name}
                        </span>
                        {post.featured && (
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200 text-xs rounded-full">
                            Featured
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer transition-colors">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {post.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full text-gray-600 dark:text-gray-300"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <img
                            src={post.author.avatar}
                            alt={post.author.name}
                            className="w-8 h-8 rounded-full"
                          />
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {post.author.name}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {formatDate(post.publishedAt)}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {post.readTime}
                          </div>
                          <div className="flex items-center">
                            <Eye className="h-4 w-4 mr-1" />
                            {formatViews(post.views)}
                          </div>
                          <div className="flex items-center">
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            {post.likes}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Popular Posts */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-orange-600" />
                  Popular This Week
                </h3>
                <div className="space-y-4">
                  {blogPosts.slice(0, 3).map((post, index) => (
                    <div key={post.id} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer">
                          {post.title}
                        </h4>
                        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                          <Eye className="h-3 w-3 mr-1" />
                          {formatViews(post.views)} views
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Newsletter Signup */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-6 text-white"
              >
                <h3 className="text-lg font-semibold mb-3">
                  Stay Updated
                </h3>
                <p className="text-indigo-100 text-sm mb-4">
                  Get the latest security insights delivered to your inbox weekly.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <button className="w-full bg-white text-indigo-600 py-2 rounded-lg hover:bg-gray-100 transition-colors font-medium">
                    Subscribe
                  </button>
                </div>
              </motion.div>

              {/* Tags Cloud */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Popular Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['phishing', 'AI', 'mobile-security', 'data-breach', 'zero-trust', 'API', 'healthcare', 'SMB', 'trends', 'malware', 'authentication', 'privacy'].map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900/20 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer transition-colors"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;