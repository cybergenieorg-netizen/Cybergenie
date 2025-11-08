import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Github, Twitter, Linkedin, Mail, Phone, MapPin, Globe, Book, PenTool as Tool, HelpCircle, Users, Lock, AlertTriangle } from 'lucide-react';

const Footer = () => {
  const footerSections = {
    security: {
      title: 'Security',
      items: [
        { label: 'Threat Scanner', path: '/dashboard' },
        { label: 'Security Dashboard', path: '/security-dashboard' },
        { label: 'Security Features', path: '/security-features' },
        { label: 'Scan History', path: '/scan-history' },
        { label: 'Real-time Alerts', path: '/alerts' }
      ]
    },
    learn: {
      title: 'Learn',
      items: [
        { label: 'What is Phishing?', path: '/learn/basics' },
        { label: 'Types of Attacks', path: '/learn/attacks' },
        { label: 'Case Studies', path: '/learn/cases' },
        { label: 'Security Guides', path: '/learn/guides' },
        { label: 'Video Tutorials', path: '/learn/videos' }
      ]
    },
    prevention: {
      title: 'Prevention',
      items: [
        { label: 'Best Practices', path: '/prevention/best-practices' },
        { label: 'Email Security', path: '/prevention/email' },
        { label: 'Password Security', path: '/prevention/passwords' },
        { label: 'Password Safety', path: '/password-safety' }
      ]
    },
    analytics: {
      title: 'Analytics',
      items: [
        { label: 'Real-time Analytics', path: '/analytics/realtime' },
        { label: 'Security Analytics', path: '/analytics/security' },
        { label: 'User Engagement', path: '/analytics/engagement' }
      ]
    },
    resources: {
      title: 'Resources',
      items: [
        { label: 'Documentation', path: '/documentation' },
        { label: 'Community Forum', path: '/community' },
        { label: 'Security Blog', path: '/blog' },
        { label: 'Browser Extension', path: '/resources/extension' },
        { label: 'Security News', path: '/resources/news' }
      ]
    },
    company: {
      title: 'Company',
      items: [
        { label: 'About Us', path: '/about' },
        { label: 'Our Team', path: '/team' },
        { label: 'Contact', path: '/contact' },
        { label: 'Careers', path: '/careers' },
        { label: 'Privacy Policy', path: '/privacy' },
        { label: 'Terms of Service', path: '/terms' }
      ]
    }
  };

  const socialLinks = [
    { icon: <Github className="h-6 w-6" />, url: 'https://github.com/phishguard' },
    { icon: <Twitter className="h-6 w-6" />, url: 'https://twitter.com/phishguard' },
    { icon: <Linkedin className="h-6 w-6" />, url: 'https://linkedin.com/company/phishguard' }
  ];

  const contactInfo = [
    { icon: <Mail />, label: 'cybergenie.info@gmail.com' },
    { icon: <Phone />, label: '+91 7499636416' },
    { icon: <MapPin />, label: '123 Security Street, Cyber City, CS 12345' }
  ];

  const stats = [
    { icon: <Shield />, value: '10K+', label: 'Protected Users' },
    { icon: <AlertTriangle />, value: '1M+', label: 'Threats Detected' },
    { icon: <Globe />, value: '150+', label: 'Countries' },
    { icon: <Users />, value: '99.9%', label: 'Satisfaction Rate' }
  ];

  return (
    <footer className="bg-white dark:bg-gray-800 border-t dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Section */}
        <div className="py-12 border-b dark:border-gray-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center text-indigo-600 dark:text-indigo-400 mb-2">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <img 
                src="/favicon.ico" 
                alt="CyberGenie" 
                className="h-8 w-8 mr-3"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling.style.display = 'inline';
                }}
              />
              <Shield className="h-8 w-8 text-indigo-600 mr-3 hidden" />
              <div className="text-xl font-bold text-gray-900 dark:text-white">
                CyberGenie
              </div>
            </div>
            <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-md">
              Protecting users from phishing attacks with advanced AI-powered detection.
              Stay safe online with our comprehensive security solutions.
            </p>
            <div className="mt-6">
              <div className="space-y-3">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="mr-2">{item.icon}</span>
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Sections */}
          {Object.entries(footerSections).map(([key, section]) => (
            <div key={key}>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {section.items.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.path}
                      className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="py-6 border-t dark:border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              © {new Date().getFullYear()} CyberGenie. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0">
              <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                <Link to="/privacy" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Terms of Service
                </Link>
                <a href="mailto:cybergenie.info@gmail.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Support
                </a>
                <Link to="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  About
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;