import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Newspaper, Calendar, User, ExternalLink, Filter, Search, TrendingUp, AlertTriangle, Shield, Globe } from 'lucide-react';

interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  category: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  author: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  source: string;
  url: string;
}

const SecurityNews = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'All News', icon: <Newspaper className="h-4 w-4" /> },
    { id: 'threats', name: 'Threat Intelligence', icon: <AlertTriangle className="h-4 w-4" /> },
    { id: 'breaches', name: 'Data Breaches', icon: <Shield className="h-4 w-4" /> },
    { id: 'vulnerabilities', name: 'Vulnerabilities', icon: <TrendingUp className="h-4 w-4" /> },
    { id: 'policy', name: 'Security Policy', icon: <Globe className="h-4 w-4" /> }
  ];

  // Mock news data - in production, this would come from a real news API
  const mockArticles: NewsArticle[] = [
    {
      id: '1',
      title: 'New Phishing Campaign Targets Financial Institutions',
      summary: 'Security researchers have identified a sophisticated phishing campaign targeting major banks and credit unions. The attack uses AI-generated content to create highly convincing fake websites.',
      category: 'threats',
      severity: 'high',
      author: 'Sarah Chen',
      publishedAt: '2024-03-15T10:30:00Z',
      readTime: '5 min read',
      tags: ['phishing', 'banking', 'AI', 'social engineering'],
      source: 'CyberSecurity Today',
      url: '#'
    },
    {
      id: '2',
      title: 'Critical Zero-Day Vulnerability Found in Popular Email Client',
      summary: 'A critical vulnerability affecting millions of users has been discovered in a widely-used email client. The flaw allows remote code execution and immediate patching is recommended.',
      category: 'vulnerabilities',
      severity: 'critical',
      author: 'Michael Rodriguez',
      publishedAt: '2024-03-14T14:15:00Z',
      readTime: '7 min read',
      tags: ['zero-day', 'email', 'RCE', 'patch'],
      source: 'Vulnerability Research',
      url: '#'
    },
    {
      id: '3',
      title: 'Major Healthcare Provider Suffers Data Breach',
      summary: 'A leading healthcare provider has disclosed a data breach affecting over 2 million patient records. The incident highlights the ongoing challenges in healthcare cybersecurity.',
      category: 'breaches',
      severity: 'high',
      author: 'Dr. Emily Watson',
      publishedAt: '2024-03-13T09:45:00Z',
      readTime: '6 min read',
      tags: ['healthcare', 'data breach', 'HIPAA', 'patient data'],
      source: 'Healthcare Security',
      url: '#'
    },
    {
      id: '4',
      title: 'New EU Cybersecurity Regulations Take Effect',
      summary: 'The European Union has implemented new cybersecurity regulations that will significantly impact how organizations handle data protection and incident reporting.',
      category: 'policy',
      severity: 'medium',
      author: 'James Thompson',
      publishedAt: '2024-03-12T16:20:00Z',
      readTime: '8 min read',
      tags: ['EU', 'regulations', 'compliance', 'GDPR'],
      source: 'Policy Watch',
      url: '#'
    },
    {
      id: '5',
      title: 'Ransomware Group Targets Critical Infrastructure',
      summary: 'A new ransomware variant has been observed targeting critical infrastructure sectors including energy and transportation. Enhanced monitoring and protection measures are advised.',
      category: 'threats',
      severity: 'critical',
      author: 'Alex Kim',
      publishedAt: '2024-03-11T11:30:00Z',
      readTime: '9 min read',
      tags: ['ransomware', 'critical infrastructure', 'energy', 'transportation'],
      source: 'Threat Intelligence',
      url: '#'
    },
    {
      id: '6',
      title: 'Mobile Banking Apps Show Security Improvements',
      summary: 'A comprehensive security assessment of mobile banking applications shows significant improvements in security posture, though some concerns remain.',
      category: 'threats',
      severity: 'low',
      author: 'Lisa Park',
      publishedAt: '2024-03-10T13:45:00Z',
      readTime: '4 min read',
      tags: ['mobile', 'banking', 'security assessment', 'improvements'],
      source: 'Mobile Security',
      url: '#'
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setArticles(mockArticles);
      setFilteredArticles(mockArticles);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = articles;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(article => article.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredArticles(filtered);
  }, [articles, selectedCategory, searchTerm]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      case 'high':
        return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'low':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Cybersecurity News & Intelligence
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Stay informed with the latest cybersecurity threats, vulnerabilities, and industry developments.
          </p>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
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

            {/* Search */}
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

        {/* Articles Grid */}
        <div className="space-y-6">
          {filteredArticles.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Newspaper className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                No articles found matching your criteria.
              </p>
            </motion.div>
          ) : (
            filteredArticles.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(article.severity)}`}>
                          {article.severity.toUpperCase()}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {article.source}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer">
                        {article.title}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {article.summary}
                      </p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-gray-400 hover:text-indigo-600 cursor-pointer ml-4 flex-shrink-0" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        {article.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(article.publishedAt)}
                      </div>
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {article.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full text-gray-600 dark:text-gray-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))
          )}
        </div>

        {/* Load More Button */}
        {filteredArticles.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
              Load More Articles
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SecurityNews;