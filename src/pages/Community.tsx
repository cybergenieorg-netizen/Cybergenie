// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { 
//   Users, 
//   MessageSquare, 
//   ThumbsUp, 
//   Reply, 
//   Search, 
//   Plus, 
//   Pin, 
//   Clock, 
//   Eye,
//   Shield,
//   AlertTriangle,
//   HelpCircle,
//   Lightbulb,
//   Award,
//   TrendingUp,
//   Filter,
//   Star
// } from 'lucide-react';

// const Community = () => {
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [showNewPost, setShowNewPost] = useState(false);

//   const categories = [
//     { id: 'all', name: 'All Discussions', icon: <MessageSquare className="h-4 w-4" />, count: 1247 },
//     { id: 'general', name: 'General Security', icon: <Shield className="h-4 w-4" />, count: 423 },
//     { id: 'threats', name: 'Threat Reports', icon: <AlertTriangle className="h-4 w-4" />, count: 189 },
//     { id: 'help', name: 'Help & Support', icon: <HelpCircle className="h-4 w-4" />, count: 312 },
//     { id: 'tips', name: 'Tips & Tricks', icon: <Lightbulb className="h-4 w-4" />, count: 156 },
//     { id: 'showcase', name: 'Success Stories', icon: <Award className="h-4 w-4" />, count: 89 }
//   ];

//   const discussions = [
//     {
//       id: 1,
//       title: "New phishing campaign targeting cryptocurrency users",
//       category: "threats",
//       author: {
//         name: "SecurityExpert_2024",
//         avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
//         reputation: 1250,
//         badge: "Expert"
//       },
//       content: "I've noticed a new phishing campaign specifically targeting cryptocurrency wallet users. The emails appear to come from popular exchanges and request immediate action to 'secure' accounts. Here are the indicators I've identified...",
//       replies: 23,
//       likes: 45,
//       views: 892,
//       isPinned: true,
//       tags: ["phishing", "cryptocurrency", "email", "urgent"],
//       createdAt: "2024-03-15T10:30:00Z",
//       lastActivity: "2024-03-15T14:22:00Z"
//     },
//     {
//       id: 2,
//       title: "How to set up two-factor authentication for maximum security",
//       category: "tips",
//       author: {
//         name: "CyberGuardian",
//         avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
//         reputation: 890,
//         badge: "Contributor"
//       },
//       content: "A comprehensive guide on setting up 2FA across different platforms. I'll cover authenticator apps, hardware keys, and backup codes...",
//       replies: 18,
//       likes: 67,
//       views: 1234,
//       isPinned: false,
//       tags: ["2FA", "authentication", "security", "guide"],
//       createdAt: "2024-03-14T16:45:00Z",
//       lastActivity: "2024-03-15T09:15:00Z"
//     },
//     {
//       id: 3,
//       title: "CyberGenie helped me avoid a major scam - Thank you!",
//       category: "showcase",
//       author: {
//         name: "GratefulUser",
//         avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
//         reputation: 156,
//         badge: "Member"
//       },
//       content: "I wanted to share my experience with how CyberGenie's real-time scanning saved me from clicking on a malicious link that would have compromised my business email...",
//       replies: 12,
//       likes: 89,
//       views: 567,
//       isPinned: false,
//       tags: ["success-story", "real-time-protection", "business"],
//       createdAt: "2024-03-13T11:20:00Z",
//       lastActivity: "2024-03-14T15:30:00Z"
//     },
//     {
//       id: 4,
//       title: "API integration help needed - bulk URL scanning",
//       category: "help",
//       author: {
//         name: "DevSecOps_Pro",
//         avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
//         reputation: 445,
//         badge: "Developer"
//       },
//       content: "I'm trying to integrate CyberGenie's API for bulk URL scanning in our CI/CD pipeline. Has anyone implemented something similar? Looking for best practices and code examples...",
//       replies: 8,
//       likes: 15,
//       views: 234,
//       isPinned: false,
//       tags: ["api", "bulk-scanning", "integration", "devops"],
//       createdAt: "2024-03-12T09:15:00Z",
//       lastActivity: "2024-03-13T12:45:00Z"
//     },
//     {
//       id: 5,
//       title: "Mobile security best practices for remote workers",
//       category: "general",
//       author: {
//         name: "RemoteSecPro",
//         avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
//         reputation: 678,
//         badge: "Contributor"
//       },
//       content: "With the rise of remote work, mobile security has become more critical than ever. Here's a comprehensive list of best practices for securing mobile devices...",
//       replies: 31,
//       likes: 78,
//       views: 1456,
//       isPinned: false,
//       tags: ["mobile-security", "remote-work", "best-practices"],
//       createdAt: "2024-03-11T14:30:00Z",
//       lastActivity: "2024-03-15T08:20:00Z"
//     }
//   ];

//   const filteredDiscussions = discussions.filter(discussion => {
//     const categoryMatch = selectedCategory === 'all' || discussion.category === selectedCategory;
//     const searchMatch = searchTerm === '' || 
//       discussion.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       discussion.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       discussion.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
//     return categoryMatch && searchMatch;
//   });

//   const getBadgeColor = (badge: string) => {
//     switch (badge) {
//       case 'Expert':
//         return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-200';
//       case 'Contributor':
//         return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200';
//       case 'Developer':
//         return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200';
//       default:
//         return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200';
//     }
//   };

//   const formatTimeAgo = (dateString: string) => {
//     const date = new Date(dateString);
//     const now = new Date();
//     const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
//     if (diffInHours < 1) return 'Just now';
//     if (diffInHours < 24) return `${diffInHours}h ago`;
//     return `${Math.floor(diffInHours / 24)}d ago`;
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
//             Community Forum
//           </h1>
//           <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
//             Connect with security professionals, share knowledge, and stay updated on the latest cybersecurity trends.
//           </p>
//         </motion.div>

//         {/* Community Stats */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-6 text-white"
//         >
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
//             <div>
//               <div className="text-2xl font-bold">15.2K</div>
//               <div className="text-indigo-100 text-sm">Members</div>
//             </div>
//             <div>
//               <div className="text-2xl font-bold">1.2K</div>
//               <div className="text-indigo-100 text-sm">Discussions</div>
//             </div>
//             <div>
//               <div className="text-2xl font-bold">8.9K</div>
//               <div className="text-indigo-100 text-sm">Replies</div>
//             </div>
//             <div>
//               <div className="text-2xl font-bold">24/7</div>
//               <div className="text-indigo-100 text-sm">Active</div>
//             </div>
//           </div>
//         </motion.div>

//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
//           {/* Categories Sidebar */}
//           <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.3 }}
//             className="lg:col-span-1"
//           >
//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sticky top-24">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
//                   Categories
//                 </h3>
//                 <button
//                   onClick={() => setShowNewPost(true)}
//                   className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
//                 >
//                   <Plus className="h-4 w-4" />
//                 </button>
//               </div>
//               <nav className="space-y-2">
//                 {categories.map((category) => (
//                   <button
//                     key={category.id}
//                     onClick={() => setSelectedCategory(category.id)}
//                     className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${
//                       selectedCategory === category.id
//                         ? 'bg-indigo-100 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
//                         : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
//                     }`}
//                   >
//                     <div className="flex items-center">
//                       {category.icon}
//                       <span className="ml-2 text-sm">{category.name}</span>
//                     </div>
//                     <span className="text-xs bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded-full">
//                       {category.count}
//                     </span>
//                   </button>
//                 ))}
//               </nav>
//             </div>
//           </motion.div>

//           {/* Main Content */}
//           <div className="lg:col-span-3">
//             {/* Search and Filters */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.4 }}
//               className="mb-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4"
//             >
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
//                 <div className="relative flex-1 max-w-md">
//                   <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
//                   <input
//                     type="text"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     placeholder="Search discussions..."
//                     className="pl-10 pr-4 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500 w-full"
//                   />
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <select className="px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 rounded-lg text-sm">
//                     <option>Latest Activity</option>
//                     <option>Most Popular</option>
//                     <option>Most Replies</option>
//                     <option>Newest</option>
//                   </select>
//                   <button
//                     onClick={() => setShowNewPost(true)}
//                     className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center"
//                   >
//                     <Plus className="h-4 w-4 mr-2" />
//                     New Post
//                   </button>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Discussions List */}
//             <div className="space-y-4">
//               {filteredDiscussions.map((discussion, index) => (
//                 <motion.div
//                   key={discussion.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.1 * index }}
//                   className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
//                 >
//                   <div className="flex items-start space-x-4">
//                     <img
//                       src={discussion.author.avatar}
//                       alt={discussion.author.name}
//                       className="w-12 h-12 rounded-full object-cover"
//                     />
//                     <div className="flex-1">
//                       <div className="flex items-start justify-between mb-2">
//                         <div>
//                           <div className="flex items-center space-x-2 mb-1">
//                             {discussion.isPinned && (
//                               <Pin className="h-4 w-4 text-indigo-600" />
//                             )}
//                             <h3 className="text-lg font-semibold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer">
//                               {discussion.title}
//                             </h3>
//                           </div>
//                           <div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400">
//                             <span className="font-medium">{discussion.author.name}</span>
//                             <span className={`px-2 py-1 rounded-full text-xs ${getBadgeColor(discussion.author.badge)}`}>
//                               {discussion.author.badge}
//                             </span>
//                             <div className="flex items-center">
//                               <Star className="h-3 w-3 mr-1 text-yellow-500" />
//                               {discussion.author.reputation}
//                             </div>
//                           </div>
//                         </div>
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                           discussion.category === 'threats' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200' :
//                           discussion.category === 'tips' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' :
//                           discussion.category === 'help' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200' :
//                           discussion.category === 'showcase' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-200' :
//                           'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200'
//                         }`}>
//                           {categories.find(c => c.id === discussion.category)?.name}
//                         </span>
//                       </div>

//                       <p className="text-gray-600 dark:text-gray-300 mb-4">
//                         {discussion.content.substring(0, 200)}...
//                       </p>

//                       <div className="flex flex-wrap gap-2 mb-4">
//                         {discussion.tags.map((tag, i) => (
//                           <span
//                             key={i}
//                             className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full text-gray-600 dark:text-gray-300"
//                           >
//                             #{tag}
//                           </span>
//                         ))}
//                       </div>

//                       <div className="flex items-center justify-between">
//                         <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
//                           <div className="flex items-center">
//                             <Reply className="h-4 w-4 mr-1" />
//                             {discussion.replies} replies
//                           </div>
//                           <div className="flex items-center">
//                             <ThumbsUp className="h-4 w-4 mr-1" />
//                             {discussion.likes} likes
//                           </div>
//                           <div className="flex items-center">
//                             <Eye className="h-4 w-4 mr-1" />
//                             {discussion.views} views
//                           </div>
//                         </div>
//                         <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
//                           <Clock className="h-4 w-4 mr-1" />
//                           {formatTimeAgo(discussion.lastActivity)}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>

//             {/* Load More */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.6 }}
//               className="text-center mt-8"
//             >
//               <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
//                 Load More Discussions
//               </button>
//             </div>
//             </motion.div>
//           </div>
//         </div>

//         {/* Community Guidelines */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.7 }}
//           className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
//         >
//           <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
//             Community Guidelines
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="text-center">
//               <Shield className="h-8 w-8 text-blue-600 mx-auto mb-3" />
//               <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
//                 Be Respectful
//               </h3>
//               <p className="text-gray-600 dark:text-gray-300 text-sm">
//                 Treat all community members with respect and professionalism.
//               </p>
//             </div>
//             <div className="text-center">
//               <Lightbulb className="h-8 w-8 text-green-600 mx-auto mb-3" />
//               <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
//                 Share Knowledge
//               </h3>
//               <p className="text-gray-600 dark:text-gray-300 text-sm">
//                 Help others by sharing your expertise and security insights.
//               </p>
//             </div>
//             <div className="text-center">
//               <Award className="h-8 w-8 text-purple-600 mx-auto mb-3" />
//               <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
//                 Stay On Topic
//               </h3>
//               <p className="text-gray-600 dark:text-gray-300 text-sm">
//                 Keep discussions focused on cybersecurity and related topics.
//               </p>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default Community;\

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  MessageSquare, 
  ThumbsUp, 
  Reply, 
  Search, 
  Plus, 
  Pin, 
  Clock, 
  Eye,
  Shield,
  AlertTriangle,
  HelpCircle,
  Lightbulb,
  Award,
  TrendingUp,
  Filter,
  Star
} from 'lucide-react';

const Community = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewPost, setShowNewPost] = useState(false);

  const categories = [
    { id: 'all', name: 'All Discussions', icon: <MessageSquare className="h-4 w-4" />, count: 1247 },
    { id: 'general', name: 'General Security', icon: <Shield className="h-4 w-4" />, count: 423 },
    { id: 'threats', name: 'Threat Reports', icon: <AlertTriangle className="h-4 w-4" />, count: 189 },
    { id: 'help', name: 'Help & Support', icon: <HelpCircle className="h-4 w-4" />, count: 312 },
    { id: 'tips', name: 'Tips & Tricks', icon: <Lightbulb className="h-4 w-4" />, count: 156 },
    { id: 'showcase', name: 'Success Stories', icon: <Award className="h-4 w-4" />, count: 89 }
  ];

  const discussions = [
    {
      id: 1,
      title: "New phishing campaign targeting cryptocurrency users",
      category: "threats",
      author: {
        name: "SecurityExpert_2024",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        reputation: 1250,
        badge: "Expert"
      },
      content: "I've noticed a new phishing campaign specifically targeting cryptocurrency wallet users. The emails appear to come from popular exchanges and request immediate action to 'secure' accounts. Here are the indicators I've identified...",
      replies: 23,
      likes: 45,
      views: 892,
      isPinned: true,
      tags: ["phishing", "cryptocurrency", "email", "urgent"],
      createdAt: "2024-03-15T10:30:00Z",
      lastActivity: "2024-03-15T14:22:00Z"
    },
    {
      id: 2,
      title: "How to set up two-factor authentication for maximum security",
      category: "tips",
      author: {
        name: "CyberGuardian",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        reputation: 890,
        badge: "Contributor"
      },
      content: "A comprehensive guide on setting up 2FA across different platforms. I'll cover authenticator apps, hardware keys, and backup codes...",
      replies: 18,
      likes: 67,
      views: 1234,
      isPinned: false,
      tags: ["2FA", "authentication", "security", "guide"],
      createdAt: "2024-03-14T16:45:00Z",
      lastActivity: "2024-03-15T09:15:00Z"
    },
    {
      id: 3,
      title: "CyberGenie helped me avoid a major scam - Thank you!",
      category: "showcase",
      author: {
        name: "GratefulUser",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        reputation: 156,
        badge: "Member"
      },
      content: "I wanted to share my experience with how CyberGenie's real-time scanning saved me from clicking on a malicious link that would have compromised my business email...",
      replies: 12,
      likes: 89,
      views: 567,
      isPinned: false,
      tags: ["success-story", "real-time-protection", "business"],
      createdAt: "2024-03-13T11:20:00Z",
      lastActivity: "2024-03-14T15:30:00Z"
    },
    {
      id: 4,
      title: "API integration help needed - bulk URL scanning",
      category: "help",
      author: {
        name: "DevSecOps_Pro",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        reputation: 445,
        badge: "Developer"
      },
      content: "I'm trying to integrate CyberGenie's API for bulk URL scanning in our CI/CD pipeline. Has anyone implemented something similar? Looking for best practices and code examples...",
      replies: 8,
      likes: 15,
      views: 234,
      isPinned: false,
      tags: ["api", "bulk-scanning", "integration", "devops"],
      createdAt: "2024-03-12T09:15:00Z",
      lastActivity: "2024-03-13T12:45:00Z"
    },
    {
      id: 5,
      title: "Mobile security best practices for remote workers",
      category: "general",
      author: {
        name: "RemoteSecPro",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
        reputation: 678,
        badge: "Contributor"
      },
      content: "With the rise of remote work, mobile security has become more critical than ever. Here's a comprehensive list of best practices for securing mobile devices...",
      replies: 31,
      likes: 78,
      views: 1456,
      isPinned: false,
      tags: ["mobile-security", "remote-work", "best-practices"],
      createdAt: "2024-03-11T14:30:00Z",
      lastActivity: "2024-03-15T08:20:00Z"
    }
  ];

  const filteredDiscussions = discussions.filter(discussion => {
    const categoryMatch = selectedCategory === 'all' || discussion.category === selectedCategory;
    const searchMatch = searchTerm === '' || 
      discussion.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      discussion.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      discussion.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return categoryMatch && searchMatch;
  });

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Expert':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-200';
      case 'Contributor':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200';
      case 'Developer':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200';
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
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
            Community Forum
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Connect with security professionals, share knowledge, and stay updated on the latest cybersecurity trends.
          </p>
        </motion.div>

        {/* Community Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-6 text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold">15.2K</div>
              <div className="text-indigo-100 text-sm">Members</div>
            </div>
            <div>
              <div className="text-2xl font-bold">1.2K</div>
              <div className="text-indigo-100 text-sm">Discussions</div>
            </div>
            <div>
              <div className="text-2xl font-bold">8.9K</div>
              <div className="text-indigo-100 text-sm">Replies</div>
            </div>
            <div>
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-indigo-100 text-sm">Active</div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Categories
                </h3>
                <button
                  onClick={() => setShowNewPost(true)}
                  className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <nav className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-indigo-100 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <div className="flex items-center">
                      {category.icon}
                      <span className="ml-2 text-sm">{category.name}</span>
                    </div>
                    <span className="text-xs bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded-full">
                      {category.count}
                    </span>
                  </button>
                ))}
              </nav>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search discussions..."
                    className="pl-10 pr-4 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500 w-full"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <select className="px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 rounded-lg text-sm">
                    <option>Latest Activity</option>
                    <option>Most Popular</option>
                    <option>Most Replies</option>
                    <option>Newest</option>
                  </select>
                  <button
                    onClick={() => setShowNewPost(true)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    New Post
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Discussions List */}
            <div className="space-y-4">
              {filteredDiscussions.map((discussion, index) => (
                <motion.div
                  key={discussion.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start space-x-4">
                    <img
                      src={discussion.author.avatar}
                      alt={discussion.author.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            {discussion.isPinned && (
                              <Pin className="h-4 w-4 text-indigo-600" />
                            )}
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer">
                              {discussion.title}
                            </h3>
                          </div>
                          <div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400">
                            <span className="font-medium">{discussion.author.name}</span>
                            <span className={`px-2 py-1 rounded-full text-xs ${getBadgeColor(discussion.author.badge)}`}>
                              {discussion.author.badge}
                            </span>
                            <div className="flex items-center">
                              <Star className="h-3 w-3 mr-1 text-yellow-500" />
                              {discussion.author.reputation}
                            </div>
                          </div>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          discussion.category === 'threats' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200' :
                          discussion.category === 'tips' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200' :
                          discussion.category === 'help' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200' :
                          discussion.category === 'showcase' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-200' :
                          'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200'
                        }`}>
                          {categories.find(c => c.id === discussion.category)?.name}
                        </span>
                      </div>

                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {discussion.content.substring(0, 200)}...
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {discussion.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full text-gray-600 dark:text-gray-300"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                          <div className="flex items-center">
                            <Reply className="h-4 w-4 mr-1" />
                            {discussion.replies} replies
                          </div>
                          <div className="flex items-center">
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            {discussion.likes} likes
                          </div>
                          <div className="flex items-center">
                            <Eye className="h-4 w-4 mr-1" />
                            {discussion.views} views
                          </div>
                        </div>
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                          <Clock className="h-4 w-4 mr-1" />
                          {formatTimeAgo(discussion.lastActivity)}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Load More */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-center mt-8"
            >
              <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                Load More Discussions
              </button>
            </motion.div>
          </div>
        </div>

        {/* Community Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Community Guidelines
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <Shield className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Be Respectful
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Treat all community members with respect and professionalism.
              </p>
            </div>
            <div className="text-center">
              <Lightbulb className="h-8 w-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Share Knowledge
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Help others by sharing your expertise and security insights.
              </p>
            </div>
            <div className="text-center">
              <Award className="h-8 w-8 text-purple-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Stay On Topic
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Keep discussions focused on cybersecurity and related topics.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Community;