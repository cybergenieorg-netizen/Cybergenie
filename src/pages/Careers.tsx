import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Clock, Users, Send, Star, TrendingUp, Shield, Code, AtSign as Design, Globe } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const applicationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  position: z.string().min(1, 'Please select a position'),
  experience: z.string().min(1, 'Please select your experience level'),
  coverLetter: z.string().min(50, 'Cover letter must be at least 50 characters'),
  resume: z.string().optional(),
});

type ApplicationFormData = z.infer<typeof applicationSchema>;

const Careers = () => {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
  });

  const jobListings = [
    {
      id: 'senior-security-engineer',
      title: 'Senior Security Engineer',
      department: 'Engineering',
      location: 'Remote / San Francisco',
      type: 'Full-time',
      experience: 'Senior Level',
      salary: '$120,000 - $160,000',
      posted: '2024-03-15',
      description: 'Lead the development of advanced threat detection systems and security infrastructure.',
      responsibilities: [
        'Design and implement security architecture for cloud-native applications',
        'Develop threat detection algorithms and machine learning models',
        'Conduct security audits and penetration testing',
        'Mentor junior engineers and lead security initiatives',
        'Collaborate with product teams on security requirements'
      ],
      requirements: [
        '5+ years of experience in cybersecurity engineering',
        'Strong knowledge of cloud security (AWS, GCP, Azure)',
        'Experience with threat detection and incident response',
        'Programming skills in Python, Go, or Rust',
        'Security certifications (CISSP, CEH, OSCP) preferred'
      ],
      benefits: [
        'Competitive salary and equity package',
        'Comprehensive health, dental, and vision insurance',
        'Flexible work arrangements and unlimited PTO',
        'Professional development budget ($5,000/year)',
        'Latest security tools and equipment'
      ]
    },
    {
      id: 'ai-ml-researcher',
      title: 'AI/ML Security Researcher',
      department: 'Research & Development',
      location: 'Remote / New York',
      type: 'Full-time',
      experience: 'Mid to Senior Level',
      salary: '$110,000 - $150,000',
      posted: '2024-03-12',
      description: 'Research and develop AI-powered security solutions for next-generation threat detection.',
      responsibilities: [
        'Research novel AI/ML approaches for cybersecurity',
        'Develop and train machine learning models for threat detection',
        'Publish research papers and present at security conferences',
        'Collaborate with academic institutions and research partners',
        'Prototype innovative security solutions'
      ],
      requirements: [
        'PhD or Masters in Computer Science, AI/ML, or related field',
        'Strong background in machine learning and deep learning',
        'Experience with cybersecurity applications of AI/ML',
        'Proficiency in Python, TensorFlow, PyTorch',
        'Published research in security or AI/ML conferences'
      ],
      benefits: [
        'Research-focused environment with academic partnerships',
        'Conference attendance and publication support',
        'Access to cutting-edge AI/ML infrastructure',
        'Flexible research time allocation',
        'Collaboration with top security researchers'
      ]
    },
    {
      id: 'frontend-developer',
      title: 'Frontend Security Developer',
      department: 'Engineering',
      location: 'Remote / Austin',
      type: 'Full-time',
      experience: 'Mid Level',
      salary: '$90,000 - $120,000',
      posted: '2024-03-10',
      description: 'Build intuitive and secure user interfaces for our cybersecurity platform.',
      responsibilities: [
        'Develop responsive web applications using React and TypeScript',
        'Implement security-focused UI/UX designs',
        'Integrate with security APIs and real-time threat feeds',
        'Optimize performance for security dashboards and analytics',
        'Ensure accessibility and cross-browser compatibility'
      ],
      requirements: [
        '3+ years of frontend development experience',
        'Strong proficiency in React, TypeScript, and modern CSS',
        'Experience with security-focused applications',
        'Knowledge of web security best practices',
        'Familiarity with data visualization libraries'
      ],
      benefits: [
        'Work on cutting-edge security technology',
        'Flexible remote work options',
        'Professional development opportunities',
        'Health and wellness benefits',
        'Collaborative and innovative team environment'
      ]
    },
    {
      id: 'product-manager',
      title: 'Product Manager - Security Solutions',
      department: 'Product',
      location: 'Remote / Seattle',
      type: 'Full-time',
      experience: 'Senior Level',
      salary: '$130,000 - $170,000',
      posted: '2024-03-08',
      description: 'Drive product strategy and roadmap for our cybersecurity platform.',
      responsibilities: [
        'Define product vision and strategy for security solutions',
        'Conduct market research and competitive analysis',
        'Work closely with engineering and design teams',
        'Gather and prioritize customer feedback and requirements',
        'Manage product roadmap and feature prioritization'
      ],
      requirements: [
        '5+ years of product management experience',
        'Strong understanding of cybersecurity market and trends',
        'Experience with B2B security products',
        'Excellent communication and leadership skills',
        'Data-driven approach to product decisions'
      ],
      benefits: [
        'Shape the future of cybersecurity products',
        'Work with industry-leading security experts',
        'Competitive compensation and equity',
        'Professional growth opportunities',
        'Impact millions of users worldwide'
      ]
    }
  ];

  const companyStats = [
    { icon: <Users className="h-6 w-6 text-blue-600" />, value: '50+', label: 'Team Members' },
    { icon: <Globe className="h-6 w-6 text-green-600" />, value: '15+', label: 'Countries' },
    { icon: <Shield className="h-6 w-6 text-purple-600" />, value: '2M+', label: 'Users Protected' },
    { icon: <TrendingUp className="h-6 w-6 text-orange-600" />, value: '99.9%', label: 'Uptime' }
  ];

  const onSubmit = async (data: ApplicationFormData) => {
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      setApplicationSubmitted(true);
      reset();
    } catch (error) {
      console.error('Error submitting application:', error);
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
            Join Our Mission to Secure the Digital World
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Help us build the next generation of cybersecurity solutions and protect millions of users worldwide.
          </p>
        </motion.div>

        {/* Company Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {companyStats.map((stat, index) => (
              <div key={index}>
                <div className="flex justify-center mb-2">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-indigo-100 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Job Listings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Open Positions
            </h2>
            <div className="space-y-6">
              {jobListings.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {job.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center">
                          <Briefcase className="h-4 w-4 mr-1" />
                          {job.department}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {job.type}
                        </div>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                      {job.salary}
                    </span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {job.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Posted: {new Date(job.posted).toLocaleDateString()}
                    </span>
                    <button
                      onClick={() => setSelectedJob(job.id)}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      View Details & Apply
                    </button>
                  </div>

                  {selectedJob === job.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-6 pt-6 border-t dark:border-gray-700"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                            Responsibilities
                          </h4>
                          <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                            {job.responsibilities.map((resp, i) => (
                              <li key={i} className="flex items-start">
                                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2 mr-2 flex-shrink-0" />
                                {resp}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                            Requirements
                          </h4>
                          <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                            {job.requirements.map((req, i) => (
                              <li key={i} className="flex items-start">
                                <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 mr-2 flex-shrink-0" />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                            Benefits
                          </h4>
                          <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                            {job.benefits.map((benefit, i) => (
                              <li key={i} className="flex items-start">
                                <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 mr-2 flex-shrink-0" />
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Application Form */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                Apply Now
              </h3>

              {applicationSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="h-8 w-8 text-green-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Application Submitted!
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Thank you for your interest. We'll review your application and get back to you soon.
                  </p>
                  <button
                    onClick={() => setApplicationSubmitted(false)}
                    className="text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Submit Another Application
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Full Name
                    </label>
                    <input
                      {...register('name')}
                      className="w-full px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Email
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      className="w-full px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Phone
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      className="w-full px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Position
                    </label>
                    <select
                      {...register('position')}
                      className="w-full px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="">Select a position</option>
                      {jobListings.map((job) => (
                        <option key={job.id} value={job.id}>
                          {job.title}
                        </option>
                      ))}
                    </select>
                    {errors.position && (
                      <p className="mt-1 text-sm text-red-600">{errors.position.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Experience Level
                    </label>
                    <select
                      {...register('experience')}
                      className="w-full px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="">Select experience</option>
                      <option value="entry">Entry Level (0-2 years)</option>
                      <option value="mid">Mid Level (3-5 years)</option>
                      <option value="senior">Senior Level (5+ years)</option>
                      <option value="lead">Lead/Principal (8+ years)</option>
                    </select>
                    {errors.experience && (
                      <p className="mt-1 text-sm text-red-600">{errors.experience.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Cover Letter
                    </label>
                    <textarea
                      {...register('coverLetter')}
                      rows={4}
                      placeholder="Tell us why you're interested in this position..."
                      className="w-full px-3 py-2 border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                    {errors.coverLetter && (
                      <p className="mt-1 text-sm text-red-600">{errors.coverLetter.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2" />
                        Submit Application
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Company Culture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Why Work With Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Mission-Driven
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Work on technology that protects millions of users from cyber threats every day.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Collaborative Team
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Join a diverse team of security experts, engineers, and researchers from around the world.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Growth Opportunities
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Continuous learning, professional development, and career advancement in cybersecurity.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Careers;