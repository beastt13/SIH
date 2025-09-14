import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Lightbulb, Award, FileText, Clock, TrendingUp, Shield } from 'lucide-react';

const About = () => {
  const challenges = [
    {
      icon: FileText,
      title: 'Document Overload',
      description: 'Managing thousands of operational documents, reports, and compliance papers manually'
    },
    {
      icon: Clock,
      title: 'Time-Consuming Processes',
      description: 'Hours spent on manual data entry, categorization, and information extraction'
    },
    {
      icon: TrendingUp,
      title: 'Inefficient Scheduling',
      description: 'Complex resource allocation and task scheduling without intelligent optimization'
    },
    {
      icon: Shield,
      title: 'Compliance Tracking',
      description: 'Ensuring all operations meet regulatory standards and maintaining audit trails'
    }
  ];

  const solutions = [
    {
      icon: Lightbulb,
      title: 'AI-Powered Processing',
      description: 'Intelligent document analysis and automatic information extraction'
    },
    {
      icon: Users,
      title: 'Smart Collaboration',
      description: 'Role-based access and seamless team coordination'
    },
    {
      icon: Target,
      title: 'Optimized Operations',
      description: 'Data-driven insights for better decision making'
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Automated compliance checking and quality control'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                Transforming Metro
                <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                  {' '}Operations
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Kochi Metro Rail Limited (KMRL) is pioneering the future of urban transportation 
                with AI-powered operational excellence. We're revolutionizing how metro systems 
                handle documentation, scheduling, and resource management.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white dark:bg-gray-800 px-6 py-3 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">2017</div>
                  <div className="text-gray-600 dark:text-gray-300 font-medium">Established</div>
                </div>
                <div className="bg-white dark:bg-gray-800 px-6 py-3 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="text-2xl font-bold text-teal-600 dark:text-teal-400">27</div>
                  <div className="text-gray-600 dark:text-gray-300 font-medium">Stations</div>
                </div>
                <div className="bg-white dark:bg-gray-800 px-6 py-3 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">85K+</div>
                  <div className="text-gray-600 dark:text-gray-300 font-medium">Daily Passengers</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-blue-500 via-teal-500 to-blue-600 rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-blue-100 leading-relaxed mb-6">
                    To create the world's most efficient and intelligent metro rail system, 
                    where technology seamlessly integrates with operations to deliver 
                    exceptional service quality and operational excellence.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                      <div className="text-lg font-bold">60%</div>
                      <div className="text-sm text-blue-100">Paperwork Reduction</div>
                    </div>
                    <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                      <div className="text-lg font-bold">99.9%</div>
                      <div className="text-sm text-blue-100">System Uptime</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Challenges We Address
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Understanding the complex operational challenges in modern metro systems
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {challenges.map((challenge, index) => (
              <motion.div
                key={challenge.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center mb-4">
                  <challenge.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {challenge.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {challenge.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Our AI-Powered Solutions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Innovative technology solutions designed specifically for metro operations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 group hover:scale-105"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <solution.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {solution.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {solution.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-teal-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Building the Future of Urban Transportation
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 leading-relaxed mb-8">
              At KMRL, we believe that technology should empower people, not complicate processes. 
              Our AI-powered platform transforms complex operational workflows into simple, 
              efficient, and intelligent systems that serve both our staff and passengers better.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <div className="text-3xl font-bold mb-2">Innovation</div>
                <p className="text-blue-100">Pioneering cutting-edge solutions for metro operations</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <div className="text-3xl font-bold mb-2">Efficiency</div>
                <p className="text-blue-100">Streamlining processes to maximize operational performance</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <div className="text-3xl font-bold mb-2">Excellence</div>
                <p className="text-blue-100">Delivering world-class service quality every day</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;