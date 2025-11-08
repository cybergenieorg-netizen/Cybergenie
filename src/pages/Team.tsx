import React from 'react';
import { motion } from 'framer-motion';
import { Users, Linkedin, Twitter, Github, Mail, Award, Code, Shield, Brain, Globe } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      role: "Chief Technology Officer",
      department: "Engineering",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
      bio: "Dr. Chen leads our technology vision with over 15 years of experience in cybersecurity and AI. She holds a PhD in Computer Science from MIT and has published over 50 research papers on machine learning security.",
      expertise: ["AI/ML Security", "Threat Detection", "Research & Development", "Cloud Security"],
      achievements: [
        "Led development of our AI threat detection engine",
        "Published 50+ research papers in top-tier conferences",
        "Former Principal Scientist at Google Security",
        "Named in Forbes 30 Under 30 for Enterprise Technology"
      ],
      social: {
        linkedin: "https://linkedin.com/in/sarahchen",
        twitter: "https://twitter.com/sarahchen_sec",
        github: "https://github.com/sarahchen"
      },
      joinedDate: "2020-01-15",
      location: "San Francisco, CA"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      role: "Chief Security Officer",
      department: "Security",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
      bio: "Michael brings 20+ years of cybersecurity expertise from Fortune 500 companies and government agencies. He specializes in enterprise security architecture and incident response.",
      expertise: ["Enterprise Security", "Incident Response", "Risk Management", "Compliance"],
      achievements: [
        "Built security programs for 3 Fortune 500 companies",
        "CISSP, CISM, and CEH certified",
        "Former FBI Cyber Division consultant",
        "Speaker at RSA Conference and Black Hat"
      ],
      social: {
        linkedin: "https://linkedin.com/in/michaelrodriguez",
        twitter: "https://twitter.com/mrodriguez_sec"
      },
      joinedDate: "2020-03-01",
      location: "Austin, TX"
    },
    {
      id: 3,
      name: "Emily Watson",
      role: "Head of Product Design",
      department: "Design",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
      bio: "Emily leads our design team with a focus on making complex security concepts accessible to everyone. She has 12+ years of experience in UX design for enterprise software.",
      expertise: ["UX/UI Design", "User Research", "Design Systems", "Accessibility"],
      achievements: [
        "Redesigned our platform increasing user engagement by 300%",
        "Led design for award-winning mobile security app",
        "Former Senior Designer at Apple and Microsoft",
        "Advocate for inclusive and accessible design"
      ],
      social: {
        linkedin: "https://linkedin.com/in/emilywatson",
        twitter: "https://twitter.com/emily_designs"
      },
      joinedDate: "2020-06-15",
      location: "New York, NY"
    },
    {
      id: 4,
      name: "Alex Thompson",
      role: "VP of Engineering",
      department: "Engineering",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
      bio: "Alex oversees our engineering teams and platform architecture. With 18+ years in software engineering, he's an expert in scalable systems and real-time data processing.",
      expertise: ["Software Architecture", "Scalable Systems", "Real-time Processing", "Team Leadership"],
      achievements: [
        "Scaled our platform to handle 10M+ daily requests",
        "Built engineering teams at 2 successful startups",
        "Expert in microservices and cloud architecture",
        "Open source contributor with 50+ projects"
      ],
      social: {
        linkedin: "https://linkedin.com/in/alexthompson",
        github: "https://github.com/alexthompson",
        twitter: "https://twitter.com/alex_codes"
      },
      joinedDate: "2020-09-01",
      location: "Seattle, WA"
    }
  ];

  const departments = [
    {
      name: "Engineering",
      icon: <Code className="h-6 w-6 text-blue-600" />,
      count: teamMembers.filter(m => m.department === "Engineering").length,
      description: "Building secure, scalable, and innovative cybersecurity solutions"
    },
    {
      name: "Security",
      icon: <Shield className="h-6 w-6 text-green-600" />,
      count: teamMembers.filter(m => m.department === "Security").length,
      description: "Protecting our users and staying ahead of emerging threats"
    },
    {
      name: "Design",
      icon: <Brain className="h-6 w-6 text-purple-600" />,
      count: teamMembers.filter(m => m.department === "Design").length,
      description: "Creating intuitive experiences for complex security concepts"
    },
    {
      name: "Research",
      icon: <Globe className="h-6 w-6 text-orange-600" />,
      count: 8,
      description: "Advancing the state of cybersecurity through cutting-edge research"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Meet Our Team
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our diverse team of security experts, engineers, and researchers is dedicated to protecting the digital world.
          </p>
        </motion.div>

        {/* Department Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Our Departments
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 text-center"
              >
                <div className="flex justify-center mb-4">
                  {dept.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {dept.name}
                </h3>
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                  {dept.count}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {dept.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Members */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Leadership Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start space-x-4 mb-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-20 h-20 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {member.name}
                      </h3>
                      <p className="text-indigo-600 dark:text-indigo-400 font-medium">
                        {member.role}
                      </p>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                        <Users className="h-4 w-4 mr-1" />
                        {member.department}
                      </div>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                        <Globe className="h-4 w-4 mr-1" />
                        {member.location}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {member.bio}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Expertise
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-indigo-100 dark:bg-indigo-900/20 text-indigo-800 dark:text-indigo-200 text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Key Achievements
                    </h4>
                    <ul className="space-y-1">
                      {member.achievements.slice(0, 2).map((achievement, i) => (
                        <li key={i} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                          <Award className="h-4 w-4 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center space-x-3">
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a
                        href={member.social.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-500"
                      >
                        <Twitter className="h-5 w-5" />
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100"
                      >
                        <Github className="h-5 w-5" />
                      </a>
                    )}
                    <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                      <Mail className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Join Our Team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white text-center"
        >
          <Users className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">
            Want to Join Our Team?
          </h2>
          <p className="text-indigo-100 max-w-2xl mx-auto mb-6">
            We're always looking for talented individuals who share our passion for cybersecurity and protecting users worldwide.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="px-6 py-3 bg-white text-indigo-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
              View Open Positions
            </button>
            <button className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-indigo-600 transition-colors">
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Team;