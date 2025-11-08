import React from 'react';
import { Download, Video, Book, PenTool as Tool, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Resources = () => {
  const resources = [
    {
      category: "Tools & Extensions",
      icon: <Tool className="h-6 w-6" />,
      items: [
        {
          title: "PhishGuard Browser Extension",
          description: "Real-time protection against phishing websites",
          link: "/download/extension",
          type: "download"
        },
        {
          title: "Email Header Analyzer",
          description: "Analyze email headers for potential threats",
          link: "/tools/email-analyzer",
          type: "tool"
        },
        {
          title: "URL Scanner",
          description: "Check URLs for malicious content",
          link: "/tools/url-scanner",
          type: "tool"
        }
      ]
    },
    {
      category: "Video Tutorials",
      icon: <Video className="h-6 w-6" />,
      items: [
        {
          title: "Identifying Phishing Emails",
          description: "Learn to spot common phishing tactics",
          duration: "15 mins",
          link: "/videos/phishing-identification"
        },
        {
          title: "Security Best Practices",
          description: "Essential security habits for online safety",
          duration: "20 mins",
          link: "/videos/security-practices"
        },
        {
          title: "Advanced Protection Techniques",
          description: "In-depth security measures for enhanced protection",
          duration: "25 mins",
          link: "/videos/advanced-protection"
        }
      ]
    },
    {
      category: "Documentation",
      icon: <Book className="h-6 w-6" />,
      items: [
        {
          title: "User Guide",
          description: "Complete guide to using PhishGuard",
          format: "PDF",
          link: "/docs/user-guide"
        },
        {
          title: "API Documentation",
          description: "Integration guide for developers",
          format: "Web",
          link: "/docs/api"
        },
        {
          title: "Security Whitepaper",
          description: "Technical details of our security measures",
          format: "PDF",
          link: "/docs/security-whitepaper"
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
            Resources & Downloads
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Everything you need to enhance your protection against phishing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center mb-6">
                  <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
                    {category.icon}
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white ml-3">
                    {category.category}
                  </h2>
                </div>

                <div className="space-y-4">
                  {category.items.map((item) => (
                    <a
                      key={item.title}
                      href={item.link}
                      className="block p-4 border dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition duration-150"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-gray-600 dark:text-gray-300">
                            {item.description}
                          </p>
                        </div>
                        {item.type === 'download' ? (
                          <Download className="h-5 w-5 text-indigo-600" />
                        ) : (
                          <ExternalLink className="h-5 w-5 text-indigo-600" />
                        )}
                      </div>
                      {item.duration && (
                        <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                          Duration: {item.duration}
                        </div>
                      )}
                      {item.format && (
                        <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                          Format: {item.format}
                        </div>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Resources;