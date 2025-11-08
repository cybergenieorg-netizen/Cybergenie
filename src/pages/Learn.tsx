import React from 'react';
import { Book, Shield, AlertTriangle, Brain, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Learn = () => {
  const sections = [
    {
      title: "Understanding Phishing",
      icon: <Book className="h-8 w-8 text-indigo-600" />,
      content: [
        {
          title: "What is Phishing?",
          description: "Learn about the basics of phishing attacks and how they work",
          link: "/learn/basics",
          topics: [
            "Social engineering tactics",
            "Common phishing methods",
            "Psychology behind attacks",
            "Evolution of phishing",
            "Real-world examples",
            "Latest attack trends",
            "Victim demographics",
            "Attack success rates"
          ]
        },
        {
          title: "Types of Phishing",
          description: "Explore different types of phishing attacks and their characteristics",
          link: "/learn/types",
          topics: [
            "Email phishing",
            "Spear phishing",
            "Whaling attacks",
            "Vishing and smishing",
            "Clone phishing",
            "Search engine phishing",
            "Domain spoofing",
            "Man-in-the-middle attacks"
          ]
        },
        {
          title: "Case Studies",
          description: "Learn from real-world cybersecurity incidents and breaches",
          link: "/learn/cases",
          topics: [
            "Major data breaches",
            "Attack methodologies",
            "Impact analysis",
            "Lessons learned",
            "Prevention strategies",
            "Recovery processes",
            "Regulatory responses",
            "Industry implications"
          ]
        },
        {
          title: "Security Guides",
          description: "Comprehensive guides for implementing security best practices",
          link: "/learn/guides",
          topics: [
            "Personal security",
            "Business frameworks",
            "Technical implementations",
            "Compliance requirements",
            "Risk assessments",
            "Security policies",
            "Training programs",
            "Audit procedures"
          ]
        },
        {
          title: "Video Tutorials",
          description: "Expert-led video tutorials on cybersecurity topics",
          link: "/learn/videos",
          topics: [
            "Interactive learning",
            "Visual demonstrations",
            "Expert insights",
            "Practical examples",
            "Step-by-step guides",
            "Tool demonstrations",
            "Real-time analysis",
            "Q&A sessions"
          ]
        }
      ]
    },
    {
      title: "Advanced Threats",
      icon: <AlertTriangle className="h-8 w-8 text-yellow-600" />,
      content: [
        {
          title: "Emerging Threats",
          description: "Stay informed about new and evolving phishing techniques",
          link: "/learn/emerging-threats",
          topics: [
            "AI-powered attacks",
            "Deepfake phishing",
            "Zero-day exploits",
            "Supply chain attacks",
            "Cloud service phishing",
            "Mobile-specific threats",
            "IoT vulnerabilities",
            "Cryptocurrency scams"
          ]
        },
        {
          title: "Industry-Specific Attacks",
          description: "Learn about targeted attacks in different sectors",
          link: "/learn/industry-attacks",
          topics: [
            "Financial sector threats",
            "Healthcare phishing",
            "Government targeting",
            "Educational institutions",
            "Retail sector attacks",
            "Technology company threats",
            "Manufacturing risks",
            "Small business targeting"
          ]
        }
      ]
    },
    {
      title: "Defense Strategies",
      icon: <Shield className="h-8 w-8 text-green-600" />,
      content: [
        {
          title: "Technical Protection",
          description: "Implement robust technical safeguards",
          link: "/learn/technical-protection",
          topics: [
            "Email authentication",
            "SSL/TLS security",
            "Two-factor authentication",
            "Password managers",
            "Network segmentation",
            "Endpoint protection",
            "DNS security",
            "Anti-phishing tools"
          ]
        },
        {
          title: "Security Culture",
          description: "Build a strong security-aware organization",
          link: "/learn/security-culture",
          topics: [
            "Employee training",
            "Security awareness",
            "Incident reporting",
            "Policy development",
            "Risk assessment",
            "Compliance requirements",
            "Security metrics",
            "Response protocols"
          ]
        }
      ]
    },
    {
      title: "AI-Powered Security",
      icon: <Brain className="h-8 w-8 text-purple-600" />,
      content: [
        {
          title: "Machine Learning Defense",
          description: "Leverage AI for enhanced protection",
          link: "/learn/ai-defense",
          topics: [
            "Pattern recognition",
            "Behavioral analysis",
            "Predictive detection",
            "Automated response",
            "Threat intelligence",
            "Real-time monitoring",
            "Risk scoring",
            "Anomaly detection"
          ]
        },
        {
          title: "Future of Security",
          description: "Explore emerging security technologies",
          link: "/learn/future-security",
          topics: [
            "Quantum computing",
            "Blockchain security",
            "Zero-trust architecture",
            "Edge computing security",
            "5G network protection",
            "Cloud-native security",
            "DevSecOps integration",
            "Privacy-preserving tech"
          ]
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-gray-900 dark:text-white mb-4"
          >
            Comprehensive Security Learning Center
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300"
          >
            Master the art of cybersecurity with our expert-curated resources
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center mb-4">
                  {section.icon}
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white ml-3">
                    {section.title}
                  </h2>
                </div>

                <div className="space-y-6">
                  {section.content.map((item) => (
                    <div key={item.title} className="border-t dark:border-gray-700 pt-4">
                      <Link 
                        to={item.link}
                        className="block hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg p-4 transition duration-150"
                      >
                        <div className="flex justify-between items-center">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {item.title}
                          </h3>
                          <ChevronRight className="h-5 w-5 text-gray-400" />
                        </div>
                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                          {item.description}
                        </p>
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          {item.topics.map((topic) => (
                            <div 
                              key={topic}
                              className="text-sm text-gray-500 dark:text-gray-400 flex items-center"
                            >
                              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mr-2" />
                              {topic}
                            </div>
                          ))}
                        </div>
                      </Link>
                    </div>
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

export default Learn;