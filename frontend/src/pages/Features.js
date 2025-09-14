import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { features } from '../mock';
import { Lock, LogIn, ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';

const Features = () => {
  const { user, isGuest } = useAuth();

  const canAccess = (feature) => {
    if (!feature.requiredRole) return true;
    if (isGuest) return false;
    if (feature.requiredRole === 'user') return true;
    if (feature.requiredRole === 'staff') return user?.role === 'staff';
    return false;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Powerful Features for
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                {' '}Modern Operations
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Discover how our AI-powered platform transforms metro operations with 
              intelligent automation, smart scheduling, and comprehensive analytics.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = Icons[feature.icon];
              const hasAccess = canAccess(feature);
              
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className={`bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 h-full ${
                    hasAccess ? 'hover:shadow-xl hover:scale-105' : 'relative overflow-hidden'
                  }`}>
                    {/* Locked overlay */}
                    {!hasAccess && (
                      <div className="absolute inset-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10">
                        <div className="text-center">
                          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center mb-4">
                            <Lock className="h-8 w-8 text-white" />
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                            🔒 Login Required
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                            {feature.requiredRole === 'staff'
                              ? 'Staff access required'
                              : 'Login to access this feature'
                            }
                          </p>
                          <Link
                            to="/login"
                            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-200 text-sm"
                          >
                            <LogIn className="h-4 w-4" />
                            <span>Login</span>
                          </Link>
                        </div>
                      </div>
                    )}

                    {/* Feature content */}
                    <div className={!hasAccess ? 'filter blur-sm' : ''}>
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        {IconComponent && <IconComponent className="h-6 w-6 text-white" />}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                        {feature.description}
                      </p>
                      
                      {hasAccess && (
                        <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                          <span>Learn more</span>
                          <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-teal-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Operations?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Join KMRL's digital transformation journey and experience the power of 
              AI-driven operational excellence.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              {isGuest ? (
                <>
                  <Link
                    to="/register"
                    className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-xl transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl"
                  >
                    <span>Get Started Today</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  <Link
                    to="/login"
                    className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-4 rounded-xl transition-all duration-200"
                  >
                    Already have an account?
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/scheduler"
                    className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-xl transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl"
                  >
                    <span>Open Scheduler</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  {user?.role === 'staff' && (
                    <Link
                      to="/dashboard"
                      className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-4 rounded-xl transition-all duration-200"
                    >
                      View Dashboard
                    </Link>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Built specifically for metro operations with industry-leading features
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Reduce Manual Work',
                description: 'Automate document processing and data entry tasks, saving hours of manual work.',
                percentage: '60%',
                metric: 'Less Paperwork'
              },
              {
                title: 'Improve Efficiency',
                description: 'Smart scheduling and resource optimization increase operational efficiency.',
                percentage: '45%',
                metric: 'Faster Processing'
              },
              {
                title: 'Enhance Accuracy',
                description: 'AI-powered validation and error checking ensure data accuracy and compliance.',
                percentage: '99%',
                metric: 'Accuracy Rate'
              }
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                    {benefit.percentage}
                  </div>
                  <div className="text-gray-500 dark:text-gray-400 font-medium mb-4">
                    {benefit.metric}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;