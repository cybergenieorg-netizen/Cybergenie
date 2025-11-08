import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Building, Users, DollarSign, Clock, Shield, Eye, TrendingDown, Award } from 'lucide-react';

const CaseStudies = () => {
  const caseStudies = [
    {
      id: 1,
      title: "The Great Twitter Bitcoin Scam (2020)",
      company: "Twitter",
      industry: "Social Media",
      impact: {
        financial: "$120,000",
        users: "130 million",
        duration: "3 hours",
        accounts: "130 high-profile"
      },
      description: "Attackers compromised high-profile Twitter accounts including Barack Obama, Elon Musk, and Bill Gates to promote a Bitcoin scam.",
      timeline: [
        { time: "3:00 PM", event: "First compromised account tweets Bitcoin scam" },
        { time: "3:30 PM", event: "Multiple celebrity accounts begin posting similar content" },
        { time: "4:00 PM", event: "Twitter notices unusual activity patterns" },
        { time: "5:30 PM", event: "Twitter locks down verified accounts" },
        { time: "6:00 PM", event: "Full investigation begins" }
      ],
      attackVector: "Social Engineering + Internal Access",
      lessons: [
        "Employee security training is critical",
        "Multi-factor authentication for all admin accounts",
        "Principle of least privilege access",
        "Real-time monitoring of high-value accounts",
        "Incident response procedures must be well-defined"
      ],
      prevention: [
        "Enhanced employee background checks",
        "Regular security awareness training",
        "Zero-trust network architecture",
        "Privileged access management systems",
        "Real-time anomaly detection"
      ],
      outcome: "Twitter improved internal security protocols and paid $150M in FTC fines",
      severity: "Critical",
      color: "bg-red-100 dark:bg-red-900/20 border-red-500"
    },
    {
      id: 2,
      title: "Target Data Breach (2013)",
      company: "Target Corporation",
      industry: "Retail",
      impact: {
        financial: "$162 million",
        users: "110 million",
        duration: "19 days",
        accounts: "40 million credit cards"
      },
      description: "Cybercriminals gained access to Target's network through a third-party HVAC vendor, stealing credit card and personal information.",
      timeline: [
        { time: "Nov 15", event: "Attackers gain access through vendor credentials" },
        { time: "Nov 27", event: "Malware installed on point-of-sale systems" },
        { time: "Dec 15", event: "Target discovers the breach" },
        { time: "Dec 19", event: "Public disclosure of the breach" },
        { time: "Jan 2014", event: "Full scope of breach revealed" }
      ],
      attackVector: "Third-party Vendor Compromise",
      lessons: [
        "Third-party vendor security is crucial",
        "Network segmentation prevents lateral movement",
        "Real-time monitoring can detect anomalies",
        "Point-of-sale systems need special protection",
        "Incident response speed affects damage scope"
      ],
      prevention: [
        "Vendor security assessments",
        "Network micro-segmentation",
        "Enhanced monitoring of POS systems",
        "Regular penetration testing",
        "Supply chain security protocols"
      ],
      outcome: "Target invested $100M+ in security improvements and faced multiple lawsuits",
      severity: "Critical",
      color: "bg-red-100 dark:bg-red-900/20 border-red-500"
    },
    {
      id: 3,
      title: "Equifax Data Breach (2017)",
      company: "Equifax",
      industry: "Financial Services",
      impact: {
        financial: "$1.4 billion",
        users: "147 million",
        duration: "76 days",
        accounts: "147 million records"
      },
      description: "Attackers exploited an unpatched vulnerability in Apache Struts to access sensitive personal and financial information.",
      timeline: [
        { time: "Mar 7", event: "Apache Struts vulnerability disclosed" },
        { time: "Mar 8", event: "Patch available but not applied" },
        { time: "May 13", event: "Attackers exploit the vulnerability" },
        { time: "Jul 29", event: "Equifax discovers the breach" },
        { time: "Sep 7", event: "Public disclosure" }
      ],
      attackVector: "Unpatched Software Vulnerability",
      lessons: [
        "Patch management is critical for security",
        "Vulnerability scanning must be continuous",
        "Web application firewalls provide additional protection",
        "Data encryption should be implemented everywhere",
        "Regular security audits are essential"
      ],
      prevention: [
        "Automated patch management systems",
        "Continuous vulnerability scanning",
        "Web application firewalls",
        "Data loss prevention tools",
        "Regular security assessments"
      ],
      outcome: "Equifax paid $700M in settlements and faced congressional hearings",
      severity: "Critical",
      color: "bg-red-100 dark:bg-red-900/20 border-red-500"
    },
    {
      id: 4,
      title: "SolarWinds Supply Chain Attack (2020)",
      company: "SolarWinds",
      industry: "Software/IT",
      impact: {
        financial: "$18 billion",
        users: "18,000 customers",
        duration: "9 months",
        accounts: "Multiple government agencies"
      },
      description: "Nation-state actors compromised SolarWinds' software update mechanism to distribute malware to thousands of organizations.",
      timeline: [
        { time: "Mar 2020", event: "Attackers compromise SolarWinds build system" },
        { time: "Apr 2020", event: "Malicious updates begin distribution" },
        { time: "Dec 2020", event: "FireEye discovers the breach" },
        { time: "Dec 13", event: "SolarWinds notifies customers" },
        { time: "Dec 14", event: "Government agencies begin response" }
      ],
      attackVector: "Supply Chain Compromise",
      lessons: [
        "Supply chain security is a national security issue",
        "Code signing verification is essential",
        "Build system security must be prioritized",
        "Continuous monitoring of software updates",
        "Zero-trust architecture for all systems"
      ],
      prevention: [
        "Secure software development lifecycle",
        "Code signing and verification",
        "Supply chain risk assessments",
        "Continuous security monitoring",
        "Incident response planning"
      ],
      outcome: "Led to new federal cybersecurity requirements and $18B in damages",
      severity: "Critical",
      color: "bg-red-100 dark:bg-red-900/20 border-red-500"
    },
    {
      id: 5,
      title: "Colonial Pipeline Ransomware (2021)",
      company: "Colonial Pipeline",
      industry: "Energy/Infrastructure",
      impact: {
        financial: "$4.4 million ransom",
        users: "50 million people",
        duration: "6 days",
        accounts: "Critical infrastructure"
      },
      description: "DarkSide ransomware group shut down the largest fuel pipeline in the US, causing widespread fuel shortages.",
      timeline: [
        { time: "May 7", event: "Ransomware attack begins" },
        { time: "May 7", event: "Colonial Pipeline shuts down operations" },
        { time: "May 8", event: "Fuel shortages begin across Southeast US" },
        { time: "May 12", event: "Pipeline operations gradually resume" },
        { time: "May 13", event: "Full operations restored" }
      ],
      attackVector: "Ransomware via Compromised Credentials",
      lessons: [
        "Critical infrastructure needs enhanced protection",
        "Operational technology security is vital",
        "Backup systems must be isolated and tested",
        "Incident response affects national security",
        "Cyber insurance doesn't prevent business impact"
      ],
      prevention: [
        "Network segmentation between IT and OT",
        "Enhanced endpoint detection and response",
        "Regular backup testing and isolation",
        "Employee security training",
        "Multi-factor authentication everywhere"
      ],
      outcome: "FBI recovered most of the ransom and new infrastructure security regulations",
      severity: "Critical",
      color: "bg-red-100 dark:bg-red-900/20 border-red-500"
    },
    {
      id: 6,
      title: "Anthem Healthcare Breach (2015)",
      company: "Anthem Inc.",
      industry: "Healthcare",
      impact: {
        financial: "$115 million",
        users: "78.8 million",
        duration: "Several weeks",
        accounts: "Personal health information"
      },
      description: "Sophisticated attackers gained access to Anthem's database containing personal information of nearly 79 million people.",
      timeline: [
        { time: "Dec 2014", event: "Initial system compromise" },
        { time: "Jan 27", event: "Anthem discovers suspicious activity" },
        { time: "Jan 29", event: "Breach confirmed by security team" },
        { time: "Feb 4", event: "Public disclosure and customer notification" },
        { time: "Feb 24", event: "Congressional hearing announced" }
      ],
      attackVector: "Spear Phishing + Privilege Escalation",
      lessons: [
        "Healthcare data requires special protection",
        "Spear phishing can bypass traditional defenses",
        "Database access controls must be granular",
        "Encryption of sensitive data is mandatory",
        "Regular security assessments prevent breaches"
      ],
      prevention: [
        "Advanced email security solutions",
        "Database activity monitoring",
        "Data encryption at rest and in transit",
        "Privileged access management",
        "Regular security training for healthcare staff"
      ],
      outcome: "Anthem paid $115M settlement and implemented comprehensive security improvements",
      severity: "High",
      color: "bg-orange-100 dark:bg-orange-900/20 border-orange-500"
    }
  ];

  const getImpactIcon = (type: string) => {
    switch (type) {
      case 'financial':
        return <DollarSign className="h-4 w-4 text-red-600" />;
      case 'users':
        return <Users className="h-4 w-4 text-blue-600" />;
      case 'duration':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'accounts':
        return <Shield className="h-4 w-4 text-purple-600" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-600" />;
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
            Cybersecurity Case Studies
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Learn from real-world cybersecurity incidents to understand attack methods, impacts, and prevention strategies.
          </p>
        </motion.div>

        <div className="space-y-12">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden border-l-4 ${study.color}`}
            >
              {/* Header */}
              <div className="p-6 border-b dark:border-gray-700">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {study.title}
                    </h2>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center">
                        <Building className="h-4 w-4 mr-1" />
                        {study.company}
                      </div>
                      <div className="flex items-center">
                        <Award className="h-4 w-4 mr-1" />
                        {study.industry}
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        study.severity === 'Critical' 
                          ? 'text-red-600 bg-red-100 dark:bg-red-900/20'
                          : 'text-orange-600 bg-orange-100 dark:bg-orange-900/20'
                      }`}>
                        {study.severity} Impact
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Impact Metrics */}
              <div className="p-6 bg-gray-50 dark:bg-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Impact Assessment
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(study.impact).map(([key, value]) => (
                    <div key={key} className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg">
                      <div className="flex justify-center mb-2">
                        {getImpactIcon(key)}
                      </div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white">
                        {value}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description and Timeline */}
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      What Happened
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      {study.description}
                    </p>
                    
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                        Attack Vector
                      </h4>
                      <p className="text-blue-700 dark:text-blue-300 text-sm">
                        {study.attackVector}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Attack Timeline
                    </h3>
                    <div className="space-y-3">
                      {study.timeline.map((event, i) => (
                        <div key={i} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0" />
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {event.time}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">
                              {event.event}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Lessons and Prevention */}
              <div className="p-6 border-t dark:border-gray-700">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <Eye className="h-5 w-5 text-orange-500 mr-2" />
                      Key Lessons Learned
                    </h3>
                    <ul className="space-y-2">
                      {study.lessons.map((lesson, i) => (
                        <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                          <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                          {lesson}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                      <Shield className="h-5 w-5 text-green-500 mr-2" />
                      Prevention Strategies
                    </h3>
                    <ul className="space-y-2">
                      {study.prevention.map((strategy, i) => (
                        <li key={i} className="flex items-start text-gray-600 dark:text-gray-300">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                          {strategy}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Outcome */}
              <div className="p-6 bg-gray-50 dark:bg-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Final Outcome
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {study.outcome}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white text-center"
        >
          <TrendingDown className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">
            Common Patterns in Major Breaches
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div>
              <h3 className="font-semibold mb-2">Human Factor</h3>
              <p className="text-indigo-100 text-sm">
                Most breaches involve human error, social engineering, or inadequate training
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Delayed Detection</h3>
              <p className="text-indigo-100 text-sm">
                Average time to detect a breach is 207 days, allowing extensive damage
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Inadequate Response</h3>
              <p className="text-indigo-100 text-sm">
                Poor incident response planning amplifies the impact and recovery time
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CaseStudies;