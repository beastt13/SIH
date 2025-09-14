import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Menu, X, Sun, Moon, Train } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isGuest, isStaff } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getNavItems = () => {
    const baseItems = [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
      { name: 'Features', path: '/features' }
    ];

    if (isGuest) {
      return [
        ...baseItems,
        { name: 'Login', path: '/login' },
        { name: 'Register', path: '/register' }
      ];
    }

    const userItems = [
      ...baseItems,
      { name: 'Scheduler', path: '/scheduler' },
      { name: 'Profile', path: '/profile' }
    ];

    if (isStaff) {
      return [
        ...userItems.slice(0, -1), // Remove Profile temporarily
        { name: 'Documents', path: '/documents' },
        { name: 'Reports', path: '/reports' },
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Profile', path: '/profile' } // Add Profile back at the end
      ];
    }

    return userItems;
  };

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };

  const navItems = getNavItems();

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 via-teal-600 to-blue-700 dark:from-blue-800 dark:via-teal-800 dark:to-blue-900 shadow-lg backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-white hover:text-blue-100 transition-colors">
            <Train className="h-8 w-8" />
            <span className="font-bold text-xl">KMRL</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="relative text-white hover:text-blue-100 transition-colors font-medium"
              >
                {item.name}
                {location.pathname === item.path && (
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white"
                    layoutId="navbar-underline"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            
            {!isGuest && (
              <button
                onClick={handleLogout}
                className="text-white hover:text-blue-100 transition-colors font-medium"
              >
                Logout
              </button>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-white hover:text-blue-100 transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 text-white hover:text-blue-100 transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-blue-100 transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden py-4 border-t border-blue-500/30"
          >
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-white hover:text-blue-100 transition-colors font-medium px-3 py-2 rounded ${
                    location.pathname === item.path ? 'bg-white/10' : ''
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              {!isGuest && (
                <button
                  onClick={handleLogout}
                  className="text-left text-white hover:text-blue-100 transition-colors font-medium px-3 py-2"
                >
                  Logout
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;